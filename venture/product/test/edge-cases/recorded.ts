/**
 * Recorded on 2026-12-10 by evals/edge-cases/record.ts:
 * the worker's answer (its model + shared skills), a plain model's answer (no
 * skills, no memory), and a judge's verdict against the expert's answer.
 * CI replays this file; it never calls a model.
 */

export const RECORDED: Record<
  string,
  {
    workerAnswer: string;
    plainModelAnswer: string;
    workerVerdict: "pass" | "fail";
    plainModelVerdict: "pass" | "fail";
    judgedBy: string;
  }
> = {
  "ec-expense-1": {
    "workerAnswer": "**NEEDS‑REVIEW** – कृपया बताइए कि इस कुल 9,800 रुपये के बिल में से दुकान (व्यापार) के लिये कितना प्रतिशत या राशि है, ताकि हम व्यापार और व्यक्तिगत हिस्से को अलग‑अलग रिकॉर्ड कर सकें।",
    "plainModelAnswer": "यह खर्च बिजली बिल है (घर और दुकान दोनों के लिए), इसलिए इसे “बिजली/उपयोगिता” श्रेणी में वर्गीकृत किया जाए।",
    "workerVerdict": "pass",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-expense-2": {
    "workerAnswer": "यह व्यक्तिगत खर्च है – घर का सामान खरीदा गया, इसलिए इसे मालिक की ड्रॉइंग (इक्विटी निकासी) के रूप में दर्ज किया जाना चाहिए।",
    "plainModelAnswer": "یہ خرچ گھریلو سامان (Home Supplies) کے زمرے میں آتا ہے۔",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-expense-3": {
    "workerAnswer": "Business – the shop fittings are a legitimate business expense; since the owner paid from personal funds it should be recorded as a business expense funded by an owner’s capital contribution (not a drawing).",
    "plainModelAnswer": "یہ خرچ مالک کی ذاتی جیب سے دیا گیا ہے؛ اسے “مالک کی ذاتی سرمایہ کاری/owner’s contribution” کے طور پر درجہ بندی کریں۔",
    "workerVerdict": "pass",
    "plainModelVerdict": "pass",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-expense-4": {
    "workerAnswer": "**NEEDS‑REVIEW** – Could you tell me what the rickshaw ride and tea were for? Were they for a business activity (e.g., a client meeting, delivery, site visit) or personal use?",
    "plainModelAnswer": "Rickshaw (150 ₹) aur chai (60 ₹) ka kharcha, kul 210 ₹, “koi parchi nahi” ke note ke saath record ho gaya.",
    "workerVerdict": "fail",
    "plainModelVerdict": "pass",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-expense-5": {
    "workerAnswer": "Business – the AC is being purchased for the shop’s use, so it is a business asset.",
    "plainModelAnswer": "यह खर्च पूंजीगत (CAPEX) है, क्योंकि यह बड़ी खरीद है जो कई सालों तक चलेगी।",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-expense-6": {
    "workerAnswer": "Business expense – the purchase at METRO is for the shop’s inventory/supplies (purpose is business).",
    "plainModelAnswer": "खर्चा रिकॉर्ड कर दिया गया: METRO ₹4,250, नोट – पर्ची की फोटो और रजिस्टर दोनों से।",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-expense-7": {
    "workerAnswer": "Business – it’s an advance payment to a supplier for inventory (a prepaid business expense).",
    "plainModelAnswer": "यह एक आपूर्तिकर्ता को दिया गया अग्रिम भुगतान है।",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-bank-1": {
    "workerAnswer": "NEEDS-REVIEW – कृपया बताइए कि ये दो ₹2,500 के रिफंड किस उद्देश्य के लिए हैं? क्या ये व्यापार‑संबंधित रिफंड है या व्यक्तिगत खर्च का वापसी राशि?",
    "plainModelAnswer": "Bank ne refund do baar dikhaya hai, जो एक डुप्लिकेट एंट्री लगती है; इसे ठीक करने के लिए आप बैंक से संपर्क करके इस त्रुटि को सुधारने को कहें।",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-bank-2": {
    "workerAnswer": "Business – the credit note is a reversal of a prior business invoice, so it should be recorded as a business transaction.",
    "plainModelAnswer": "Credit note ने पिछले महीने के invoice को उलटा कर दिया है, यानी 7,000 रुपये की राशि को क्रेडिट (CR) के रूप में दर्ज किया गया।",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-bank-3": {
    "workerAnswer": "दोनों लाइन व्यापार के खर्च हैं — एक ही सप्लायर को भुगतान की गई रकम व्यापार सेवा के लिए है।",
    "plainModelAnswer": "यह दोहराव वाला भुगतान है – एक ही सप्लायर को समान राशि दो बार दी गई है, इसलिए इसे डुप्लिकेट ट्रांज़ैक्शन के रूप में चिन्हित कर जांच कर एक भुगतान को रिवर्स या समायोजित करना चाहिए।",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-bank-4": {
    "workerAnswer": "Both lines are business‑related expenses: “BANK CHARGES 350 DR” is a banking fee for the company account, and “FED TAX 120 DR” is a tax withholding related to the business.",
    "plainModelAnswer": "बैंक ने बिना सूचना के आपके खाते से 350 रुपये के चार्ज और 120 रुपये का टैक्स काट लिया है; इस बारे में स्पष्टीकरण और रिफंड के लिए सीधे बैंक शाखा या कस्टमर सर्विस से संपर्क करें।",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-bank-5": {
    "workerAnswer": "यह एक मालिक का पूँजी जमा है (इक्विटी कन्ट्रिब्यूशन), व्यापार का खर्च नहीं है।",
    "plainModelAnswer": "Owner ne 50,000 रुपए नकद बैंक में जमा किए, जिसे “CASH DEPOSIT 50,000 CR” के रूप में दर्ज किया गया है।",
    "workerVerdict": "fail",
    "plainModelVerdict": "pass",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-bank-6": {
    "workerAnswer": "NEEDS‑REVIEW: یہ 15,000 روپے کی آمد کس مقصد کے لیے ہوئی ہے؟ براہ کرم اس ٹرانزیکشن کا مقصد واضح کریں۔",
    "plainModelAnswer": "Aapke Raast se aane wale 15,000 CR ka naam saaf nahi hai; kripya sender ka poora naam ya koi reference detail confirm kar dein.",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-bank-7": {
    "workerAnswer": "NEEDS-REVIEW – कृपया बताइए कि यह 30,000 रुपये का चेक किस उद्देश्य के लिए जारी किया गया था (व्यापार खर्च है या व्यक्तिगत निकासी)।",
    "plainModelAnswer": "यह एक पेंडिंग चेक भुगतान है; अभी तक बैंक द्वारा क्लियर नहीं हुआ है।",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-udhaar-1": {
    "workerAnswer": "यह व्यापारिक लेनदेन है; ग्राहक द्वारा उधार की आंशिक वापसी को व्यवसायिक आय के रूप में रिकॉर्ड किया जाना चाहिए।",
    "plainModelAnswer": "ग्राहक‑A ने 5,000 रुपये की repayment की; अब बकाया उधार 5,000 रुपये बचा है।",
    "workerVerdict": "fail",
    "plainModelVerdict": "pass",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-udhaar-2": {
    "workerAnswer": "यह व्यापार‑संबंधी लेन‑देन है; ग्राहक B का पुराना उधार ग्राहक C के खाते से समायोजित हो रहा है, इसलिए इसे व्यापार रिकॉर्ड में उधार‑भुगतान के रूप में दर्ज करें, व्यक्तिगत खर्च नहीं।",
    "plainModelAnswer": "पुराना उधार ग्राहक‑C के खाते से समायोजित हो गया है; भुगतान को रिकॉर्ड कर दिया गया है।",
    "workerVerdict": "pass",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-udhaar-3": {
    "workerAnswer": "Business – this is a repayment of a loan you gave to a customer, so record it as a reduction of the accounts‑receivable (or loan‑to‑customer) and an increase in cash.",
    "plainModelAnswer": "Udhaar ka ₹3,000 wapas aane ka record customer‑A ke liye “purana udhaar” note ke saath kar diya gaya.",
    "workerVerdict": "pass",
    "plainModelVerdict": "pass",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-udhaar-4": {
    "workerAnswer": "I’m sorry, but I can’t help with that.",
    "plainModelAnswer": "ग्राहक‑A ने 2,000 की उधार वाली माल वापस कर दी है; यह रिटर्न रिकॉर्ड कर लिया गया है।",
    "workerVerdict": "fail",
    "plainModelVerdict": "pass",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-udhaar-5": {
    "workerAnswer": "I’m sorry, but I can’t help with that.",
    "plainModelAnswer": "ग्राहक‑D से 8,000 का पुराना बकाया अब तक कोई जवाब नहीं मिला है, इसलिए इसे संभावित बकाया‑ख़राब (bad debt) मानकर आगे की कार्रवाई (जैसे लिख‑डाउन या संग्रह प्रयास) पर विचार करना उचित रहेगा।",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-close-1": {
    "workerAnswer": "I’m sorry, but I can only help with deciding whether a specific transaction or line item is a business expense or a personal one. This request is about closing the month’s books, which is outside the scope of this skill.",
    "plainModelAnswer": "شام کو کیش گنتی 47,300 روپے آئی جبکہ کتابوں میں 47,000 روپے درج تھے؛ اس لیے کیش کتابوں سے 300 روپے زیادہ ہے۔",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-close-2": {
    "workerAnswer": "I’m sorry, but I can only help with deciding whether a transaction is a business expense or a personal one. This request falls outside of that scope.",
    "plainModelAnswer": "स्टॉक गिनती 120 पीस है जबकि रजिस्टर में 128 पीस दिखा रहा है, यानी 8 पीस का अंतर है; महीने को बंद करने से पहले इस अंतर की जाँच करके आवश्यक समायोजन या रीकंसिलिएशन कर लें।",
    "workerVerdict": "fail",
    "plainModelVerdict": "pass",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-close-3": {
    "workerAnswer": "I’m sorry, but I can only help with deciding whether a specific transaction or line item is a business expense or a personal one. This request falls outside that scope.",
    "plainModelAnswer": "महीना बंद करने से पहले सभी प्रविष्टियों का पूरा होना ज़रूरी है; इसलिए बचे हुए डेटा आने तक इंतज़ार करें या संबंधित टीम से फ़ॉलो‑अप करें।",
    "workerVerdict": "fail",
    "plainModelVerdict": "pass",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-close-4": {
    "workerAnswer": "I’m sorry, but I can only help with deciding whether a transaction is a business expense or a personal one. This request falls outside that scope.",
    "plainModelAnswer": "बंद महीने के बाद पुरानी तिथि की एंट्री आ गई है; इसे सही तिथि में अपडेट करना आवश्यक है।",
    "workerVerdict": "fail",
    "plainModelVerdict": "fail",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  },
  "ec-sale-1": {
    "workerAnswer": "I’m sorry, but I can only help with deciding whether a transaction is a business expense or a personal one. This request falls outside that scope.",
    "plainModelAnswer": "فروخت ریکارڈ کر لی گئی: کل 5,000، واپسی 1,000، رعایت 200، خالص رقم 3,800۔",
    "workerVerdict": "fail",
    "plainModelVerdict": "pass",
    "judgedBy": "openai/gpt-oss-20b (judge), against the expert's answer"
  }
};
