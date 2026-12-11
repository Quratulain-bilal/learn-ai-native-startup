#!/usr/bin/env python3
"""Build a defence video: screen render + SAPI voice + ffmpeg.

Usage:  python make_video.py defence-3
Output: defence-3.mp4 next to this script.
"""
import os
import re
import shutil
import subprocess
import sys
import tempfile
import textwrap
import time
import wave

import win32com.client
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FFMPEG = __import__("imageio_ffmpeg").get_ffmpeg_exe()
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
PRODUCT = os.path.abspath(os.path.join(HERE, "..", "..", "product"))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
DOCS = os.path.join(ROOT, "docs")

W, H = 1920, 1080
BG = (16, 20, 24)
PANEL = (28, 34, 42)
ACCENT = (43, 108, 176)
WHITE = (240, 244, 248)
DIM = (150, 160, 172)
SUB_BG = (0, 0, 0, 200)

F_TITLE = r"C:\Windows\Fonts\seguibl.ttf"
F_BODY = r"C:\Windows\Fonts\segoeui.ttf"
F_MONO = r"C:\Windows\Fonts\consola.ttf"
F_MONOB = r"C:\Windows\Fonts\consolab.ttf"

VOICE_RE = re.compile(r'\*\*VOICE:\*\*\s*"?([^"\n]+?)"?\s*$', re.M)


def font(path, size):
    return ImageFont.truetype(path, size)


def voice_texts(md_path):
    """Return {card_number: voice_text} parsed from a cards markdown file."""
    text = open(md_path, encoding="utf-8").read()
    cards = {}
    parts = re.split(r"^## Card (\d+)", text, flags=re.M)
    for i in range(1, len(parts), 2):
        num = int(parts[i])
        m = VOICE_RE.search(parts[i + 1])
        if m:
            cards[num] = m.group(1).strip()
    return cards


def speak(text, wav_path):
    speaker = win32com.client.Dispatch("SAPI.SpVoice")
    speaker.Voice = speaker.GetVoices("Name=Microsoft David Desktop").Item(0)
    stream = win32com.client.Dispatch("SAPI.SpFileStream")
    stream.Open(wav_path, 3)
    speaker.AudioOutputStream = stream
    speaker.Speak(text)
    stream.Close()


def wav_duration(path):
    with wave.open(path, "rb") as w:
        return w.getnframes() / w.getframerate()


def screenshot(url, png_path, size=(1600, 760)):
    if os.path.exists(png_path):
        os.remove(png_path)
    subprocess.run(
        [EDGE, "--headless", "--disable-gpu", "--hide-scrollbars",
         f"--screenshot={png_path}", f"--window-size={size[0]},{size[1]}", url],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60,
    )
    for _ in range(30):
        if os.path.exists(png_path) and os.path.getsize(png_path) > 1000:
            time.sleep(0.3)
            return Image.open(png_path).convert("RGB")
        time.sleep(0.5)
    raise RuntimeError(f"screenshot failed: {url}")


def run_cmd(cmd, cwd, timeout=240):
    r = subprocess.run(cmd, cwd=cwd, shell=True, capture_output=True,
                       text=True, timeout=timeout)
    return (r.stdout + r.stderr).strip()


def wrap(draw, text, fnt, max_w):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=fnt) <= max_w:
            cur = t
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def base_frame(header, card_no, total):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 92], fill=PANEL)
    d.rectangle([0, 92, W, 98], fill=ACCENT)
    d.text((50, 26), header, font=font(F_TITLE, 40), fill=WHITE)
    tag = f"Card {card_no}/{total}"
    tw = d.textlength(tag, font=font(F_BODY, 30))
    d.text((W - 50 - tw, 32), tag, font=font(F_BODY, 30), fill=DIM)
    return img, d


def draw_subtitle(img, d, text):
    fnt = font(F_BODY, 30)
    lines = wrap(d, text, fnt, W - 160)
    lines = lines[:4]
    lh = 42
    box_h = 30 + lh * len(lines)
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.rectangle([0, H - box_h, W, H], fill=(0, 0, 0, 190))
    y = H - box_h + 15
    for ln in lines:
        lw = d.textlength(ln, font=fnt)
        od.text(((W - lw) / 2, y), ln, font=fnt, fill=(255, 255, 255))
        y += lh
    img.paste(Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB"), (0, 0))


def render_title(d, big, small):
    f1, f2 = font(F_TITLE, 88), font(F_BODY, 44)
    w1 = d.textlength(big, font=f1)
    d.text(((W - w1) / 2, 380), big, font=f1, fill=WHITE)
    w2 = d.textlength(small, font=f2)
    d.text(((W - w2) / 2, 520), small, font=f2, fill=DIM)


def render_browser(img, d, url, shot):
    x0, y0, x1, y1 = 110, 140, W - 110, 840
    d.rounded_rectangle([x0, y0, x1, y1], 14, fill=(250, 250, 250))
    d.rounded_rectangle([x0, y0, x1, y0 + 64], 14, fill=(225, 228, 232))
    d.rectangle([x0, y0 + 40, x1, y0 + 64], fill=(225, 228, 232))
    for i, c in enumerate([(255, 95, 86), (255, 189, 46), (39, 201, 63)]):
        d.ellipse([x0 + 24 + i * 34, y0 + 22, x0 + 44 + i * 34, y0 + 42], fill=c)
    bar_x0 = x0 + 140
    d.rounded_rectangle([bar_x0, y0 + 14, x1 - 24, y0 + 50], 18, fill=(255, 255, 255))
    d.text((bar_x0 + 18, y0 + 20), url, font=font(F_MONO, 24), fill=(40, 40, 40))
    shot_w = x1 - x0 - 40
    shot_h = y1 - y0 - 90
    shot = shot.resize((shot_w, shot_h))
    img.paste(shot, (x0 + 20, y0 + 80))


def render_code(d, path, start, end, highlights=()):
    d.rounded_rectangle([90, 140, W - 90, 840], 14, fill=(24, 28, 36))
    d.text((120, 158), path.replace("\\", "/"), font=font(F_MONOB, 28), fill=(120, 190, 255))
    lines = open(path, encoding="utf-8", errors="replace").read().splitlines()
    fnt = font(F_MONO, 27)
    n = max(end - start + 1, 1)
    lh = min(40, 615 // n)
    if lh < 30:
        fnt = font(F_MONO, 22)
        lh = min(40, 615 // n)
    y = 210
    for ln in range(start, end + 1):
        if ln > len(lines):
            break
        if ln in highlights:
            d.rectangle([100, y - 4, W - 100, y + lh - 6], fill=(43, 60, 84))
        d.text((120, y), f"{ln:>4}", font=fnt, fill=(90, 100, 115))
        content = lines[ln - 1].rstrip()
        if len(content) > 95:
            content = content[:92] + "..."
        d.text((210, y), content, font=fnt, fill=(230, 234, 240))
        y += lh


def render_terminal(d, title, output):
    d.rounded_rectangle([90, 140, W - 90, 840], 14, fill=(8, 10, 12))
    d.text((120, 158), title, font=font(F_MONOB, 28), fill=(120, 255, 160))
    fnt = font(F_MONO, 24)
    y = 215
    for raw in output.splitlines()[:24]:
        line = raw.rstrip()
        if len(line) > 105:
            line = line[:102] + "..."
        color = (120, 255, 160) if ("PASS" in line or "passed" in line or "Tests " in line) else (220, 225, 230)
        d.text((120, y), line, font=fnt, fill=color)
        y += 32


def build(defence):
    md = os.path.join(HERE, f"{defence}-cards.md")
    voices = voice_texts(md)
    specs = SPECS[defence]
    tmp = tempfile.mkdtemp(prefix=f"{defence}-")
    segs = []
    total = len(specs)
    for spec in specs:
        n = spec["card"]
        print(f"[{defence}] card {n}/{total}: voice...", flush=True)
        text = voices[n]
        wav = os.path.join(tmp, f"card{n}.wav")
        speak(text, wav)
        dur = wav_duration(wav)
        print(f"[{defence}] card {n}: screen ({spec['type']})...", flush=True)
        img, d = base_frame(spec["header"], n, total)
        t = spec["type"]
        if t == "title":
            render_title(d, spec["big"], spec["small"])
        elif t == "browser":
            shot = screenshot(spec["url"], os.path.join(tmp, f"shot{n}.png"))
            render_browser(img, d, spec["url"], shot)
        elif t == "code":
            render_code(d, spec["file"], spec["start"], spec["end"], spec.get("hi", ()))
        elif t == "terminal":
            out = run_cmd(spec["cmd"], spec.get("cwd", PRODUCT))
            render_terminal(d, spec["title"], out)
        draw_subtitle(img, d, text)
        png = os.path.join(tmp, f"card{n}.png")
        img.save(png)
        seg = os.path.join(tmp, f"seg{n}.mp4")
        subprocess.run(
            [FFMPEG, "-y", "-loop", "1", "-framerate", "30", "-i", png,
             "-i", wav, "-c:v", "libx264", "-tune", "stillimage",
             "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k",
             "-shortest", seg],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=300,
        )
        segs.append(seg)
        print(f"[{defence}] card {n}: done ({dur:.1f}s)", flush=True)
    lst = os.path.join(tmp, "list.txt")
    with open(lst, "w", encoding="utf-8") as f:
        for s in segs:
            f.write(f"file '{s}'\n")
    out = os.path.join(HERE, f"{defence}.mp4")
    subprocess.run(
        [FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", lst,
         "-c", "copy", out],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=300,
    )
    total_d = sum(wav_duration(os.path.join(tmp, f"card{s['card']}.wav")) for s in specs)
    print(f"[{defence}] FINAL: {out}  ({total_d/60:.1f} min)", flush=True)
    shutil.rmtree(tmp, ignore_errors=True)


SPECS = {
    "defence-3": [
        {"card": 1, "type": "title", "header": "Defence 3 - Step 24 - Security Review",
         "big": "Defence 3", "small": "Step 24: Security Review Before Any User"},
        {"card": 2, "type": "browser", "header": "1. The product works",
         "url": "https://ledger-desk-product.learn-mcp-step-01.workers.dev/healthz"},
        {"card": 3, "type": "browser", "header": "1. The product works",
         "url": "https://ledger-desk-product.learn-mcp-step-01.workers.dev/privacy"},
        {"card": 4, "type": "code", "header": "2. One request through the code",
         "file": os.path.join(PRODUCT, "src", "tenant", "index.ts"),
         "start": 131, "end": 145, "hi": (135,)},
        {"card": 5, "type": "code", "header": "2. One request through the code",
         "file": os.path.join(PRODUCT, "src", "api", "v1.ts"),
         "start": 102, "end": 116, "hi": (104,)},
        {"card": 6, "type": "code", "header": "2. One request through the code",
         "file": os.path.join(PRODUCT, "src", "api", "v1.ts"),
         "start": 112, "end": 123, "hi": (116,)},
        {"card": 7, "type": "terminal", "header": "3. One isolation decision, with its test",
         "cmd": "npx vitest run test/tenant/cross-tenant.test.ts",
         "title": "cd venture\\product  &&  npx vitest run test/tenant/cross-tenant.test.ts"},
        {"card": 8, "type": "code", "header": "4. One fix, with its test",
         "file": os.path.join(PRODUCT, "test", "security", "security-review.test.ts"),
         "start": 61, "end": 75, "hi": (61, 74)},
        {"card": 9, "type": "terminal", "header": "4. One fix, with its test",
         "cmd": "npx vitest run test/security/security-review.test.ts",
         "title": "npx vitest run test/security/security-review.test.ts"},
        {"card": 10, "type": "title", "header": "Defence 3 - complete",
         "big": "Thank you", "small": "Defence 3 - Step 24 - Security Review"},
    ],
    "defence-4": [
        {"card": 1, "type": "title", "header": "Defence 4 - Step 27 - The PMF Verdict",
         "big": "Defence 4", "small": "Step 27: The PMF Verdict"},
        {"card": 2, "type": "code", "header": "1. The numbers against the targets",
         "file": os.path.join(DOCS, "pmf-verdict.md"),
         "start": 5, "end": 19, "hi": (11,)},
        {"card": 3, "type": "code", "header": "1. The numbers against the targets",
         "file": os.path.join(DOCS, "pmf-verdict.md"),
         "start": 21, "end": 26, "hi": (21,)},
        {"card": 4, "type": "code", "header": "2. My decision",
         "file": os.path.join(DOCS, "decision-log.md"),
         "start": 28, "end": 32, "hi": (28,)},
        {"card": 5, "type": "code", "header": "3. The strongest argument against",
         "file": os.path.join(DOCS, "pmf-verdict.md"),
         "start": 40, "end": 52, "hi": (42,)},
        {"card": 6, "type": "code", "header": "3. My answer",
         "file": os.path.join(DOCS, "pmf-verdict.md"),
         "start": 53, "end": 56, "hi": (53,)},
        {"card": 7, "type": "code", "header": "4. One thing I changed",
         "file": os.path.join(DOCS, "operations", "specs", "record-sale.md"),
         "start": 1, "end": 14, "hi": (1,)},
        {"card": 8, "type": "title", "header": "Defence 4 - complete",
         "big": "Thank you", "small": "Defence 4 - Step 27 - The PMF Verdict"},
    ],
    "defence-5": [
        {"card": 1, "type": "title", "header": "Defence 5 - Step 34 - Production Ready",
         "big": "Defence 5", "small": "Step 34: Production Ready"},
        {"card": 2, "type": "code", "header": "1. The platform working under load",
         "file": os.path.join(PRODUCT, "docs", "load-report.md"),
         "start": 22, "end": 34, "hi": (32,)},
        {"card": 3, "type": "code", "header": "2. One assignment, followed from its trace",
         "file": os.path.join(PRODUCT, "docs", "service-levels.md"),
         "start": 40, "end": 52, "hi": (47,)},
        {"card": 4, "type": "terminal", "header": "3. One isolation decision, with its test",
         "cmd": "npx vitest run test/tenant/cross-tenant.test.ts",
         "title": "npx vitest run test/tenant/cross-tenant.test.ts"},
        {"card": 5, "type": "code", "header": "4. One change I made to what the AI wrote",
         "file": os.path.join(PRODUCT, "docs", "load-report.md"),
         "start": 38, "end": 46, "hi": (40,)},
        {"card": 6, "type": "title", "header": "Defence 5 - complete",
         "big": "Thank you", "small": "Defence 5 - Step 34 - Production Ready"},
    ],
    "defence-6": [
        {"card": 1, "type": "title", "header": "Defence 6 - Step 41 - Launch Exit Test",
         "big": "Defence 6", "small": "Step 41: The Founder Operating System"},
        {"card": 2, "type": "code", "header": "Part 1: Repeatable growth",
         "file": os.path.join(DOCS, "launch-gate.md"),
         "start": 7, "end": 24, "hi": (7,)},
        {"card": 3, "type": "code", "header": "Part 2: Production load",
         "file": os.path.join(DOCS, "launch-gate.md"),
         "start": 26, "end": 43, "hi": (26,)},
        {"card": 4, "type": "code", "header": "Part 3: Runs without me",
         "file": os.path.join(DOCS, "launch-gate.md"),
         "start": 44, "end": 62, "hi": (44,)},
        {"card": 5, "type": "code", "header": "The decision",
         "file": os.path.join(DOCS, "launch-gate.md"),
         "start": 74, "end": 86, "hi": (78,)},
        {"card": 6, "type": "code", "header": "The strongest argument against",
         "file": os.path.join(DOCS, "launch-gate.md"),
         "start": 69, "end": 75, "hi": (69,)},
        {"card": 7, "type": "code", "header": "One thing I stopped doing myself",
         "file": os.path.join(DOCS, "operations", "founder-audit.md"),
         "start": 7, "end": 24, "hi": (24,)},
        {"card": 8, "type": "title", "header": "Defence 6 - complete",
         "big": "Thank you", "small": "Defence 6 - Step 41 - Launch Exit Test"},
    ],
    "defence-7": [
        {"card": 1, "type": "title", "header": "Ledger Desk - Demo Day - Defence 7",
         "big": "Ledger Desk", "small": "One human and AI - 50 steps - Demo Day"},
        {"card": 2, "type": "browser", "header": "1. The product doing real work",
         "url": "https://ledger-desk-product.learn-mcp-step-01.workers.dev/"},
        {"card": 3, "type": "terminal", "header": "2. The five tests - records I own",
         "cmd": "npx ksor build",
         "cwd": os.path.join(ROOT, "ksor"),
         "title": "cd venture\\ksor  &&  npx ksor build"},
        {"card": 4, "type": "code", "header": "3. The evidence trail",
         "file": os.path.join(DOCS, "evidence-trail.md"),
         "start": 5, "end": 14, "hi": (5,)},
        {"card": 5, "type": "code", "header": "4. The numbers, as they are",
         "file": os.path.join(DOCS, "traction.md"),
         "start": 3, "end": 12, "hi": (5,)},
        {"card": 6, "type": "code", "header": "5. The week away and the moat",
         "file": os.path.join(DOCS, "operations", "week-away.md"),
         "start": 3, "end": 14, "hi": (3,)},
        {"card": 7, "type": "code", "header": "6. The next ninety days",
         "file": os.path.join(DOCS, "next-90-days.md"),
         "start": 5, "end": 14, "hi": (5,)},
        {"card": 8, "type": "title", "header": "Demo Day - complete",
         "big": "Thank you", "small": "Ledger Desk - my Universal AI Application"},
    ],
}


if __name__ == "__main__":
    build(sys.argv[1])
