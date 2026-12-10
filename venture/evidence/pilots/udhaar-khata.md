# Udhaar khata (owner sheet)

Har gaahak ke liye ek code (A, B, C). Asli naam aap apne paas rakhein - sheet mein kabhi naam nahi.
Raqam hamesha decimal me: `35000.00`, `1200.50` (comma nahi, `1,000` ghalat hai).

## Har gaahak ka khulasa (sab se pehle yeh dekhein)

| Code | Kul udhaar diya | Kul wapas aaya | Baqi |
| --- | --- | --- | --- |
| A | 35000.00 | 10000.00 | 25000.00 |
| B | 20000.00 | | 20000.00 |
| C | 15000.00 | | 15000.00 |

**Kul lena baqi:** 60000.00

## Roz ka record (har line ek entry)

| Tareekh | Code | Kya | Bikri (udhaar) | Nagad aaya | Us waqt baqi |
| --- | --- | --- | --- | --- | --- |
| 2026-12-02 | A | suit 2500 + chadar 1000 | 3500.00 | | 3500.00 |
| 2026-12-03 | B | parde 20000 | 20000.00 | | 20000.00 |
| 2026-12-04 | C | suit | 15000.00 | | 15000.00 |
| 2026-12-15 | A | wapas kiya | | 10000.00 | 25000.00 |

## Rules

- **Bikri:** ek sale ke sab items ek line mein likho (suit + chadar + parde), ya product mein `record_sale` se bolo - woh items khud alag rakhta hai.
- **Udhaar:** jis din udhaar sale ho, usi din likho (tareekh ke saath). Code wahi jo pehle se hai - naya banda, naya code.
- **Wapas aaya paisa:** har payment ki apni line - "Nagad aaya" mein likho - taake uska hisaab alag dikhe. "Us waqt baqi" har line par likho (pehla baqi + naya udhaar - wapas aaya).
- **Kharcha:** parchi ho ya na ho, likho. Parchi na ho to "parchi nahi" likh do - kharcha kabhi chhodo mat.
- Kisi ne zyada de diya to baqi minus me aayega: usse wapas karna hai ya agla sale adjust karna hai.
- Mahine ke aakhir me "Kul lena baqi" close sheet me likho.
