// Family health records — the only file you need to edit.
// Dates are YYYY-MM-DD. "check: true" = read from handwriting, compare with the medicine strip.

window.HEALTH = {
  updated: "2026-12-09",
  people: [
    // ─────────────────────────────── ABU ───────────────────────────────
    {
      id: "abu",
      short: "Abu",
      headline: "Diabetes and blood pressure are both above target",
      intro: "69-year-old man. Latest tests on 9 December 2026 at IDC, ordered by Dr. Aamir Naseer.",
      name: "Nadeem Ahsan",
      age: 69,
      sex: "Male",
      ids: "IDC MRN K-0-81647",
      conditions: ["Type 2 diabetes", "High blood pressure", "Fatty liver (grade III)", "Small left kidney stone", "Acidity / dyspepsia", "Overweight"],
      // Clinical summary for the Doctor view
      clinical: {
        sex: "M", dob: "", allergies: "Not recorded",
        problems: [
          { term: "Type 2 diabetes mellitus", detail: "Uncontrolled. HbA1c 9.1% (eAG 214 mg/dL) on 09/12/26." },
          { term: "Essential hypertension", detail: "Uncontrolled. 150/95 mmHg on 07/12/26. Triforge started." },
          { term: "Non-alcoholic fatty liver disease, grade III", detail: "Per history. FibroScan done 09/12/26, report pending." },
          { term: "Left renal calculus", detail: "Small. Per history; no imaging report on file." },
          { term: "Mildly reduced eGFR", detail: "eGFR 58 (18/07/26) → 71 (09/12/26); creatinine 1.30 → 1.10. Urea 52, BUN 24.3 (mildly ↑)." },
          { term: "Dyspepsia", detail: "On itopride; likely PPI." },
          { term: "Raised BMI", detail: "Height/weight not recorded. Sub-optimal dietary compliance noted." }
        ],
        past: [
          "Jul 2026: leukocytosis with neutrophilia (WBC 19,370, ANC 17,046 on 18/07/26), resolved by 09/12/26 (WBC 9,170). Clinical episode not documented.",
          "Uric acid 7.3 (Jul) → 7.0 mg/dL (Dec), upper limit of normal.",
          "HCV Ab non-reactive (0.12 S/CO) on 09/12/26."
        ],
        vitals: [
          { date: "2026-12-07", bp: "150/95", hr: "", wt: "", note: "Clinic" },
          { date: "2026-12-09", bp: "", hr: "76 (ECG)", wt: "", note: "IDC" }
        ],
        reports: [
          { date: "2026-12-09", name: "ECG (12-lead)", by: "Dr. Farheen Jahangir Raja, Cardiologist, IDC", text: "Sinus rhythm, 76/min. Left axis deviation. P, QRS, T, PR, QT, ST and TP normal; no pathological Q waves. Impression: normal ECG." },
          { date: "2026-12-09", name: "Peripheral smear", by: "IDC haematology", text: "Lymphocytosis, microcytosis (MCV 81). Platelets adequate on smear." }
        ]
      },

      // Plain-language summary. status: bad | warn | good | wait
      summary: [
        { area: "Diabetes", status: "bad", value: "HbA1c 9.1%", text: "Not controlled. Average blood sugar over the last 3 months was about 214 mg/dL. The usual goal is an HbA1c near 7%." },
        { area: "Blood pressure", status: "bad", value: "150/95", text: "High at the clinic on 7 December. The goal for someone with diabetes is below 130/80. Triforge was started for this." },
        { area: "Kidneys", status: "warn", value: "eGFR 71", text: "Mildly reduced, but better than in July: eGFR rose from 58 to 71 and creatinine fell from 1.30 to 1.10. Urea is slightly high, so he should drink enough water." },
        { area: "Liver", status: "wait", value: "FibroScan", text: "Fatty liver grade III on record. The FibroScan report is due on 10 December." },
        { area: "Heart (ECG)", status: "good", value: "Normal", text: "Normal ECG with a heart rate of 76. The only note is left axis deviation." },
        { area: "Blood count", status: "good", value: "Normal", text: "The infection seen in July has cleared: white cells fell from 19,370 to 9,170. Red cells are slightly small (MCV 81)." },
        { area: "Hepatitis C", status: "good", value: "Negative", text: "No hepatitis C antibodies found (0.12; below 1.0 is negative)." }
      ],

      // Key markers for the range chart. ref = test name in results; min/max = chart scale.
      key: [
        { ref: "HbA1c", min: 4, max: 12, hi: 5.7, mark: 7, markLabel: "goal 7" },
        { label: "Blood pressure", sub: "top number", unit: "mmHg", lo: 90, hi: 130, min: 90, max: 180, points: { "2026-12-07": 150 }, show: "150/95" },
        { ref: "eGFR", min: 0, max: 120 },
        { ref: "Creatinine", min: 0.4, max: 2 },
        { ref: "Urea", min: 0, max: 80 },
        { ref: "Uric acid", min: 2, max: 10 },
        { ref: "White cells (WBC)", min: 0, max: 20000 },
        { ref: "Haemoglobin", min: 10, max: 18 },
        { ref: "Hepatitis C antibody", min: 0, max: 5, label: "Hepatitis C" }
      ],

      documents: [
        { title: "IDC lab report", date: "2026-12-09", kind: "Lab report", by: "Islamabad Diagnostic Centre", detail: "HbA1c · Kidney tests · CBC · Hepatitis C · ECG", pages: ["reports/img/2026-12-09_nadeem_p1.png", "reports/img/2026-12-09_nadeem_p2.png", "reports/img/2026-12-09_nadeem_p3.png", "reports/img/2026-12-09_nadeem_p4.png"], pdf: "reports/2026-12-09_nadeem_IDC_full-report.pdf" },
        { title: "Prescription", date: "2026-12-07", kind: "Prescription", by: "Dr. Aamir Naseer, Naseer Clinic", detail: "Medicines + tests advised", pages: ["scans/2026-12-07_nadeem_rx_p1.webp", "scans/2026-12-07_nadeem_rx_p2_tests.webp"] }
      ],

      // when: any of "Morning", "Afternoon", "Night"; note = how to take
      medicines: [
        { name: "Triforge 5/160/12.5", what: "Amlodipine + Valsartan + Hydrochlorothiazide", for: "Blood pressure", when: ["Morning"], note: "1 tablet", check: true },
        { name: "Xenglu-Lin 10/5", what: "Empagliflozin + Linagliptin", for: "Diabetes", when: ["Morning"], note: "1 tablet with breakfast", check: true },
        { name: "Glucophage XR 1000", what: "Metformin (slow release)", for: "Diabetes", when: ["Night"], note: "1 tablet with dinner" },
        { name: "Ganaton 50", what: "Itopride", for: "Stomach / bloating", when: ["Morning", "Night"], note: "1 tablet before meals" },
        { name: "Werden 30 (capsule)", what: "Likely an acid-reducer", for: "Acidity", when: ["Morning"], note: "1 capsule before breakfast", check: true },
        { name: "Ispaghol husk", what: "Psyllium fibre", for: "Digestion", when: ["Night"], note: "2 spoons in water" },
        { name: "Nuberol Forte", what: "Paracetamol + Orphenadrine", for: "Pain", when: [], note: "1 tablet up to twice a day, only when needed", check: true }
      ],

      // [test, plain meaning, unit, normal range text, {date: value}, low, high]
      results: [
        { group: "Diabetes", rows: [
          ["HbA1c", "3-month sugar average", "%", "below 5.7 (diabetic ≥ 6.5)", { "2026-12-09": 9.1 }, null, 6.5],
          ["Average glucose", "estimated from HbA1c", "mg/dL", "—", { "2026-12-09": 214 }, null, 140]
        ]},
        { group: "Kidneys", rows: [
          ["eGFR", "kidney filtering power", "mL/min", "above 60", { "2026-07-18": 58, "2026-12-09": 71 }, 60, null],
          ["Creatinine", "kidney waste marker", "mg/dL", "0.80 – 1.30", { "2026-07-18": 1.30, "2026-12-09": 1.10 }, 0.8, 1.3],
          ["Urea", "", "mg/dL", "10 – 50", { "2026-07-18": 53, "2026-12-09": 52 }, 10, 50],
          ["BUN", "blood urea nitrogen", "mg/dL", "6 – 23", { "2026-07-18": 24.8, "2026-12-09": 24.3 }, 6, 23],
          ["Uric acid", "gout / stone risk", "mg/dL", "3.4 – 7.2", { "2026-07-18": 7.3, "2026-12-09": 7.0 }, 3.4, 7.2]
        ]},
        { group: "Blood count (CBC)", rows: [
          ["Haemoglobin", "", "g/dL", "13 – 17", { "2026-07-18": 15.0, "2026-07-20": 14.6, "2026-07-23": 13.8, "2026-12-09": 14.4 }, 13, 17],
          ["White cells (WBC)", "infection marker", "/mm³", "4,000 – 10,000", { "2026-07-18": 19370, "2026-07-20": 14940, "2026-07-23": 13860, "2026-12-09": 9170 }, 4000, 10000],
          ["Platelets", "", "/mm³", "150,000 – 425,000", { "2026-07-18": 248000, "2026-07-20": 192000, "2026-07-23": 223000, "2026-12-09": 328000 }, 150000, 425000],
          ["Neutrophils", "", "%", "40 – 80", { "2026-07-18": 88, "2026-07-20": 82, "2026-07-23": 84, "2026-12-09": 59 }, 40, 80],
          ["Lymphocytes", "", "%", "20 – 40", { "2026-07-18": 6, "2026-07-20": 14, "2026-07-23": 13, "2026-12-09": 33 }, 20, 40],
          ["RBC", "", "mil/mm³", "4.50 – 5.50", { "2026-07-18": 5.56, "2026-07-20": 5.42, "2026-07-23": 5.14, "2026-12-09": 5.44 }, 4.5, 5.5],
          ["Hematocrit", "", "%", "40 – 50", { "2026-07-18": 46, "2026-07-20": 45, "2026-07-23": 42, "2026-12-09": 44 }, 40, 50],
          ["MCV", "red cell size", "fL", "83 – 101", { "2026-07-18": 83, "2026-07-20": 83, "2026-07-23": 82, "2026-12-09": 81 }, 83, 101],
          ["MCH", "", "pg", "27 – 32", { "2026-07-18": 27, "2026-07-20": 27, "2026-07-23": 27, "2026-12-09": 27 }, 27, 32],
          ["MCHC", "", "g/dL", "32 – 35", { "2026-07-18": 33, "2026-07-20": 32, "2026-07-23": 33, "2026-12-09": 33 }, 32, 35],
          ["RDW-CV", "", "%", "11.6 – 15.0", { "2026-07-18": 14, "2026-07-20": 14, "2026-07-23": 14, "2026-12-09": 13 }, 11.6, 15],
          ["Monocytes", "", "%", "2 – 10", { "2026-07-18": 5, "2026-07-20": 4, "2026-07-23": 3, "2026-12-09": 5 }, 2, 10],
          ["Eosinophils", "", "%", "1 – 6", { "2026-07-18": 1, "2026-07-20": 0, "2026-07-23": 0, "2026-12-09": 2 }, 1, 6],
          ["Abs. neutrophils", "", "/mm³", "2,000 – 7,000", { "2026-07-18": 17046, "2026-07-20": 12251, "2026-07-23": 11642, "2026-12-09": 5410 }, 2000, 7000],
          ["Abs. lymphocytes", "", "/mm³", "1,000 – 3,000", { "2026-07-18": 1162, "2026-07-20": 2092, "2026-07-23": 1802, "2026-12-09": 3050 }, 1000, 3000]
        ], note: "Lab comment (9 Dec): mild lymphocytosis and microcytosis (small red cells); platelets adequate." },
        { group: "Other tests", rows: [
          ["Hepatitis C antibody", "", "S/CO", "below 1.0 = negative", { "2026-12-09": 0.12 }, null, 1.0],
          ["ECG", "heart tracing", "", "", { "2026-12-09": "Normal" }, null, null]
        ]}
      ],
      pending: [
        { test: "Liver FibroScan", due: "10 Dec 2026, 12:18 PM", where: "IDC" }
      ],

      visits: [
        { date: "2026-12-07", doctor: "Dr. Aamir Naseer", place: "Naseer Clinic, Dhoke Ali Akbar, Rawalpindi",
          found: "BP 150/95 (not controlled). Diabetes, overweight, fatty liver grade III, small left kidney stone, dyspepsia. Diet not being followed well.",
          plan: "New medicines (see Medicines). Tests: CBC, urea/creatinine, uric acid, HbA1c, liver FibroScan, hepatitis C, ECG." },
        { date: "2026-07-18", doctor: "IDC lab tests", place: "Islamabad Diagnostic Centre",
          found: "Blood tests on 18, 20 and 23 July: high white cells (infection), eGFR 58.", plan: "Values shown under Test results." }
      ]
    },

    // ─────────────────────────────── AMMI ───────────────────────────────
    {
      id: "ammi",
      short: "Ammi",
      headline: "Diabetes is not controlled; most blood results are still due",
      intro: "60-year-old woman, registered at IDC as Robina Nadeem. Latest tests on 9 December 2026, ordered by Dr. Aamir Naseer.",
      name: "Rubina Kausar",
      aka: "Robina Nadeem (at IDC)",
      age: 60,
      sex: "Female",
      ids: "IDC MRN K-8-49538",
      conditions: ["Type 2 diabetes (uncontrolled)", "High blood pressure", "Possible diabetic nerve damage (feet/hands)"],
      clinical: {
        sex: "F", dob: "", allergies: "Not recorded",
        problems: [
          { term: "Type 2 diabetes mellitus", detail: "Uncontrolled per clinic 07/12/26. Glycosuria +++ and ketonuria (trace) on urine R/E 09/12/26. HbA1c pending." },
          { term: "Essential hypertension", detail: "Controlled. 120/70 mmHg on 07/12/26." },
          { term: "Suspected diabetic peripheral neuropathy", detail: "Clinical suspicion 07/12/26. Methylcobalamin started." }
        ],
        past: [
          "Urine R/E 09/12/26: SG 1.030 (concentrated), pH 5.0; no proteinuria, haematuria, pyuria or nitrites."
        ],
        vitals: [
          { date: "2026-12-07", bp: "120/70", hr: "", wt: "67 kg", note: "Clinic" }
        ],
        reports: []
      },

      summary: [
        { area: "Diabetes", status: "bad", value: "Urine sugar +++", text: "Blood sugar is high enough to spill into the urine, with a trace of ketones. The doctor noted her diabetes is uncontrolled." },
        { area: "Blood pressure", status: "good", value: "120/70", text: "Within target at the clinic on 7 December." },
        { area: "Nerves", status: "warn", value: "Suspected", text: "The doctor suspects diabetic nerve damage and started vitamin B12 (Cobolmin)." },
        { area: "Urine infection", status: "good", value: "None", text: "No pus cells, blood or protein. The urine is concentrated, so she should drink more water." },
        { area: "Other blood tests", status: "wait", value: "Pending", text: "CBC, HbA1c, kidney tests, ALT (liver) and cholesterol — due 9–10 Dec." }
      ],

      key: [
        { label: "Sugar in urine", unit: "", scale: ["Neg", "Trace", "+", "++", "+++"], normal: 0, value: 4, date: "2026-12-09", show: "+++" },
        { label: "Ketones in urine", unit: "", scale: ["Neg", "Trace", "+", "++", "+++"], normal: 0, value: 1, date: "2026-12-09", show: "Trace" },
        { label: "Blood pressure", sub: "top number", unit: "mmHg", lo: 90, hi: 130, min: 90, max: 180, points: { "2026-12-07": 120 }, show: "120/70" },
        { ref: "Specific gravity", label: "Urine specific gravity", min: 1.000, max: 1.040 },
        { label: "HbA1c", pending: "Due 10 Dec, 2:30 PM" },
        { label: "Kidney function", pending: "Due 9 Dec, 8:30 PM" },
        { label: "Cholesterol", pending: "Due 9 Dec, 8:30 PM" },
        { label: "Liver (ALT)", pending: "Due 10 Dec, 2:30 PM" },
        { label: "Blood count", pending: "Due 10 Dec, 2:30 PM" }
      ],

      documents: [
        { title: "IDC urine report", date: "2026-12-09", kind: "Lab report", by: "Islamabad Diagnostic Centre", detail: "Urine R/E", pages: ["reports/img/2026-12-09_rubina_urine.png"], pdf: "reports/2026-12-09_rubina_IDC_urine-RE.pdf" },
        { title: "Prescription", date: "2026-12-07", kind: "Prescription", by: "Dr. Aamir Naseer, Naseer Clinic", detail: "Medicines + tests advised", pages: ["scans/2026-12-07_rubina_rx_p1.png", "scans/2026-12-07_rubina_rx_p2_tests.png"] }
      ],

      medicines: [
        { name: "Diafard Forte XR 10/5/1000", what: "3-in-1 diabetes tablet (with metformin)", for: "Diabetes", when: ["Morning"], note: "1 tablet with breakfast", check: true },
        { name: "Diamicron MR 30", what: "Gliclazide", for: "Diabetes", when: ["Morning"], note: "1 tablet before breakfast", check: true },
        { name: "Glucophage XR 750", what: "Metformin (slow release)", for: "Diabetes", when: ["Night"], note: "1 tablet with dinner", check: true },
        { name: "Esitag 25", what: "Name unclear", for: "—", when: ["Morning"], note: "1 tablet", check: true },
        { name: "Cobolmin 1 mg SL", what: "Vitamin B12 (methylcobalamin)", for: "Nerves", when: ["Afternoon"], note: "1 tablet under the tongue", check: true },
        { name: "6th tablet (50)", what: "Name unclear", for: "—", when: ["Night"], note: "See prescription photo", check: true }
      ],

      results: [
        { group: "Urine (R/E)", rows: [
          ["Glucose in urine", "", "", "Negative", { "2026-12-09": "+++" }, null, null, "H"],
          ["Ketones", "", "", "Negative", { "2026-12-09": "Trace" }, null, null, "H"],
          ["Specific gravity", "concentration", "", "1.003 – 1.025", { "2026-12-09": 1.030 }, 1.003, 1.025],
          ["Protein", "", "", "Negative", { "2026-12-09": "Negative" }, null, null],
          ["Blood", "", "", "Negative", { "2026-12-09": "Negative" }, null, null],
          ["Pus cells", "infection sign", "/HPF", "0 – 5", { "2026-12-09": "1–2" }, null, null],
          ["pH", "", "", "4.5 – 7.5", { "2026-12-09": 5.0 }, 4.5, 7.5],
          ["Nitrite", "", "", "Negative", { "2026-12-09": "Negative" }, null, null],
          ["Bilirubin", "", "", "Negative", { "2026-12-09": "Negative" }, null, null],
          ["Urobilinogen", "", "µmol/L", "3 – 25", { "2026-12-09": 3.4 }, 3, 25],
          ["RBC", "", "/HPF", "Nil", { "2026-12-09": "Nil" }, null, null],
          ["Epithelial cells", "", "/HPF", "0 – 10", { "2026-12-09": "1–2" }, null, null],
          ["Crystals / casts", "", "", "Nil", { "2026-12-09": "Nil" }, null, null]
        ], note: "Glucose and ketone results were rechecked by the lab." }
      ],
      pending: [
        { test: "Lipid profile (cholesterol)", due: "9 Dec 2026, 8:30 PM", where: "IDC" },
        { test: "Kidney tests (urea / creatinine)", due: "9 Dec 2026, 8:30 PM", where: "IDC" },
        { test: "HbA1c", due: "10 Dec 2026, 2:30 PM", where: "IDC" },
        { test: "CBC (blood count)", due: "10 Dec 2026, 2:30 PM", where: "IDC" },
        { test: "ALT (liver)", due: "10 Dec 2026, 2:30 PM", where: "IDC" }
      ],

      visits: [
        { date: "2026-12-07", doctor: "Dr. Aamir Naseer", place: "Naseer Clinic, Dhoke Ali Akbar, Rawalpindi",
          found: "BP 120/70. Weight 67 kg. Diabetes uncontrolled; possible diabetic neuropathy.",
          plan: "New medicines (see Medicines). Tests: CBC, HbA1c, urea/creatinine, urine R/E, ALT, lipid profile." }
      ]
    }
  ]
};
