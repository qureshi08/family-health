// Family health records. This is the only file you need to edit.
// Dates are YYYY-MM-DD.
// Rule for this file: write only what a document says. Anything read from handwriting
// gets sure:false (medicines) or "as read" wording. Interpretation stays out.

window.HEALTH = {
  updated: "2026-12-09",
  people: [
    // ─────────────────────────────── ABU ───────────────────────────────
    {
      id: "abu",
      short: "Abu",
      name: "Nadeem Ahsan",
      age: 69,
      sex: "Male",
      ids: "IDC MRN K-0-81647",
      headline: "HbA1c and blood pressure are above range; kidney tests have improved since July",
      intro: "69-year-old man. Latest tests on 9 December 2026 at IDC, ordered by Dr. Aamir Naseer.",
      conditions: ["Type 2 diabetes", "High blood pressure", "Fatty liver (grade III)", "Small left kidney stone", "Dyspepsia (indigestion)", "Raised BMI"],

      // Doctor view
      clinical: {
        sex: "M", allergies: "Not recorded",
        problems: [
          { term: "Type 2 diabetes mellitus", detail: "Listed on Rx 07/12/26. HbA1c 9.1% (eAG 214 mg/dL) on 09/12/26." },
          { term: "Hypertension", detail: "Rx 07/12/26 notes “BP not controlled”; 150/95 mmHg at that visit (single reading)." },
          { term: "Fatty liver, grade III", detail: "As written on Rx 07/12/26. Imaging report not on file. FibroScan done 09/12/26, report pending." },
          { term: "Small left renal calculus", detail: "As read from handwritten Rx 07/12/26. Imaging report not on file." },
          { term: "Dyspepsia", detail: "Listed on Rx 07/12/26." },
          { term: "Raised BMI", detail: "Listed on Rx 07/12/26 with “? diet compliance”. Height and weight not recorded." }
        ],
        findings: [
          "Renal, 18/07/26 → 09/12/26: creatinine 1.30 → 1.10 mg/dL, eGFR 58 → 71, urea 53 → 52 mg/dL (ref 10–50), BUN 24.8 → 24.3 mg/dL (ref 6–23), uric acid 7.3 → 7.0 mg/dL (ref 3.4–7.2).",
          "CBC, 18/07/26: WBC 19,370/mm³, neutrophils 88%, ANC 17,046. Repeat 20/07 and 23/07 still raised. 09/12/26: WBC 9,170, differential within range. Reason for July tests not documented.",
          "HCV Ab 0.12 S/CO (non-reactive, cut-off 1.0) on 09/12/26."
        ],
        vitals: [
          { date: "2026-12-07", bp: "150/95", hr: "", wt: "", note: "Clinic (from Rx)" },
          { date: "2026-12-09", bp: "", hr: "76", wt: "", note: "Rate on ECG, IDC" }
        ],
        reports: [
          { date: "2026-12-09", name: "ECG", by: "Dr. Farheen Jahangir Raja, Cardiologist, IDC", text: "Sinus rhythm, rate 76/min. Axis: left axis deviation. P wave, QRS, T wave, PR, QT, ST and TP reported normal; no Q waves. Comment: “Normal ECG.”" },
          { date: "2026-12-09", name: "Peripheral film", by: "IDC", text: "“Peripheral smear reveals Lymphocytosis. Microcytosis. Platelets are adequate on smear.”" }
        ]
      },

      // Family view. status: bad | warn | good | wait
      summary: [
        { area: "Diabetes", status: "bad", value: "HbA1c 9.1%", text: "Above the lab's diabetic level (6.5% or more). It means blood sugar averaged about 214 mg/dL over roughly the last 3 months. The doctor sets his personal target." },
        { area: "Blood pressure", status: "bad", value: "150/95", text: "One reading at the clinic on 7 December. The doctor wrote that his BP is not controlled." },
        { area: "Kidneys", status: "warn", value: "Mostly in range", text: "eGFR 71 is in IDC's normal range (above 60) and better than July (58). Creatinine also improved (1.30 to 1.10). Urea and BUN are slightly above range, about the same as July." },
        { area: "Liver", status: "wait", value: "Report due", text: "The prescription lists fatty liver grade III. The FibroScan report from IDC is due on 10 December." },
        { area: "Heart tracing (ECG)", status: "good", value: "Normal ECG", text: "The cardiologist's comment is “Normal ECG”. The report also lists left axis deviation; ask the doctor whether it matters." },
        { area: "Blood count", status: "good", value: "Mostly in range", text: "Red cells are slightly small (MCV 81) and lymphocytes are just above range. White cells were high in July (19,370) and are normal now (9,170). The reports do not say why they were high." },
        { area: "Hepatitis C", status: "good", value: "Negative", text: "0.12; the lab counts anything below 1.0 as negative." }
      ],

      // Range chart. ref = test name in results; min/max = chart scale only.
      key: [
        { ref: "HbA1c", min: 4, max: 12 },
        { label: "Blood pressure", sub: "top number, one clinic reading", unit: "mmHg", lo: 90, hi: 140, min: 90, max: 180, points: { "2026-12-07": 150 }, show: "150/95", rangeNote: "Zone shown: 90–140, a commonly used limit; not from a lab" },
        { ref: "eGFR", min: 0, max: 120 },
        { ref: "Creatinine", min: 0.4, max: 2 },
        { ref: "Urea", min: 0, max: 80 },
        { ref: "Uric acid", min: 2, max: 10 },
        { ref: "White cells (WBC)", min: 0, max: 20000 },
        { ref: "Haemoglobin", min: 10, max: 18 },
        { ref: "Hepatitis C antibody", min: 0, max: 5, label: "Hepatitis C" }
      ],

      documents: [
        { title: "IDC lab report", date: "2026-12-09", kind: "Lab report", by: "Islamabad Diagnostic Centre", detail: "HbA1c, kidney tests, CBC, hepatitis C, ECG", pages: ["reports/img/2026-12-09_nadeem_p1.png", "reports/img/2026-12-09_nadeem_p2.png", "reports/img/2026-12-09_nadeem_p3.png", "reports/img/2026-12-09_nadeem_p4.png"], pdf: "reports/2026-12-09_nadeem_IDC_full-report.pdf" },
        { title: "Prescription", date: "2026-12-07", kind: "Prescription", by: "Dr. Aamir Naseer, Naseer Clinic", detail: "Handwritten: diagnoses, medicines, tests advised", pages: ["scans/2026-12-07_nadeem_rx_p1.webp", "scans/2026-12-07_nadeem_rx_p2_tests.webp"] }
      ],

      // sure:false = name or strength could not be read with confidence.
      // what = contents only for brands read clearly; otherwise left blank.
      medicines: [
        { name: "Triforge 5/160/12.5", sure: true, what: "Amlodipine + valsartan + hydrochlorothiazide", for: "Blood pressure", when: ["Morning"], note: "1 tablet" },
        { name: "Xenglu-Lin 10/5", sure: false, what: "", for: "Not confirmed", when: ["Morning"], note: "1 tablet with breakfast" },
        { name: "Glucophage XR 1000", sure: true, what: "Metformin, extended release", for: "Diabetes", when: ["Night"], note: "1 tablet with dinner" },
        { name: "Ganaton 50", sure: true, what: "Itopride", for: "Stomach", when: ["Morning", "Night"], note: "1 tablet before meals (written 1+0+1)" },
        { name: "Ispaghol husk", sure: true, what: "Psyllium husk", for: "Fibre", when: ["Night"], note: "2 spoons" },
        { name: "Werden 30 (capsule)", sure: false, what: "", for: "Not confirmed", when: ["Morning"], note: "1 capsule before breakfast" },
        { name: "Nuberol Forte", sure: false, what: "", for: "Not confirmed", when: [], note: "1+0+1, possibly only when needed" }
      ],

      // [test, plain meaning, unit, reference range as printed, {date: value}, low, high, forced flag]
      // low/high are only set where the report prints a numeric range.
      results: [
        { group: "Diabetes", rows: [
          ["HbA1c", "average blood sugar, about 3 months", "%", "below 5.7 normal; 5.7–6.4 prediabetic; 6.5 or more diabetic", { "2026-12-09": 9.1 }, null, 5.7],
          ["Average glucose", "estimated from HbA1c", "mg/dL", "—", { "2026-12-09": 214 }, null, null]
        ]},
        { group: "Kidneys", rows: [
          ["eGFR", "kidney filtering rate", "mL/min/1.73m²", "above 60 normal; 15–60 borderline", { "2026-07-18": 58, "2026-12-09": 71 }, 60, null],
          ["Creatinine", "", "mg/dL", "0.80 – 1.30", { "2026-07-18": 1.30, "2026-12-09": 1.10 }, 0.8, 1.3],
          ["Urea", "", "mg/dL", "10 – 50", { "2026-07-18": 53, "2026-12-09": 52 }, 10, 50],
          ["BUN", "blood urea nitrogen", "mg/dL", "6 – 23", { "2026-07-18": 24.8, "2026-12-09": 24.3 }, 6, 23],
          ["Uric acid", "", "mg/dL", "3.4 – 7.2", { "2026-07-18": 7.3, "2026-12-09": 7.0 }, 3.4, 7.2]
        ]},
        { group: "Blood count (CBC)", rows: [
          ["Haemoglobin", "", "g/dL", "13 – 17", { "2026-07-18": 15.0, "2026-07-20": 14.6, "2026-07-23": 13.8, "2026-12-09": 14.4 }, 13, 17],
          ["White cells (WBC)", "white blood cells", "/mm³", "4,000 – 10,000", { "2026-07-18": 19370, "2026-07-20": 14940, "2026-07-23": 13860, "2026-12-09": 9170 }, 4000, 10000],
          ["Platelets", "", "/mm³", "150,000 – 425,000", { "2026-07-18": 248000, "2026-07-20": 192000, "2026-07-23": 223000, "2026-12-09": 328000 }, 150000, 425000],
          ["Neutrophils", "", "%", "40 – 80", { "2026-07-18": 88, "2026-07-20": 82, "2026-07-23": 84, "2026-12-09": 59 }, 40, 80],
          ["Lymphocytes", "", "%", "20 – 40", { "2026-07-18": 6, "2026-07-20": 14, "2026-07-23": 13, "2026-12-09": 33 }, 20, 40],
          ["RBC", "red blood cells", "mil/mm³", "4.50 – 5.50", { "2026-07-18": 5.56, "2026-07-20": 5.42, "2026-07-23": 5.14, "2026-12-09": 5.44 }, 4.5, 5.5],
          ["Hematocrit", "", "%", "40 – 50", { "2026-07-18": 46, "2026-07-20": 45, "2026-07-23": 42, "2026-12-09": 44 }, 40, 50],
          ["MCV", "red cell size", "fL", "83 – 101", { "2026-07-18": 83, "2026-07-20": 83, "2026-07-23": 82, "2026-12-09": 81 }, 83, 101],
          ["MCH", "", "pg", "27 – 32", { "2026-07-18": 27, "2026-07-20": 27, "2026-07-23": 27, "2026-12-09": 27 }, 27, 32],
          ["MCHC", "", "g/dL", "32 – 35", { "2026-07-18": 33, "2026-07-20": 32, "2026-07-23": 33, "2026-12-09": 33 }, 32, 35],
          ["RDW-CV", "", "%", "11.6 – 15.0", { "2026-07-18": 14, "2026-07-20": 14, "2026-07-23": 14, "2026-12-09": 13 }, 11.6, 15],
          ["Monocytes", "", "%", "2 – 10", { "2026-07-18": 5, "2026-07-20": 4, "2026-07-23": 3, "2026-12-09": 5 }, 2, 10],
          ["Eosinophils", "", "%", "1 – 6", { "2026-07-18": 1, "2026-07-20": 0, "2026-07-23": 0, "2026-12-09": 2 }, 1, 6],
          ["Abs. neutrophils", "", "/mm³", "2,000 – 7,000", { "2026-07-18": 17046, "2026-07-20": 12251, "2026-07-23": 11642, "2026-12-09": 5410 }, 2000, 7000],
          ["Abs. lymphocytes", "", "/mm³", "1,000 – 3,000", { "2026-07-18": 1162, "2026-07-20": 2092, "2026-07-23": 1802, "2026-12-09": 3050 }, 1000, 3000],
          ["Abs. monocytes", "", "/mm³", "200 – 1,000", { "2026-07-18": 968, "2026-07-20": 598, "2026-07-23": 416, "2026-12-09": 460 }, 200, 1000],
          ["Abs. eosinophils", "", "/mm³", "20 – 500", { "2026-07-18": 194, "2026-07-20": 0, "2026-07-23": 0, "2026-12-09": 200 }, 20, 500]
        ], note: "Lab comment, 9 Dec: “Peripheral smear reveals Lymphocytosis. Microcytosis. Platelets are adequate on smear.”" },
        { group: "Other tests", rows: [
          ["Hepatitis C antibody", "", "S/CO", "below 1.0 negative; 1.0–5.0 borderline; above 5.0 positive", { "2026-12-09": 0.12 }, null, 1.0],
          ["ECG", "heart tracing", "", "", { "2026-12-09": "Normal ECG" }, null, null]
        ]}
      ],
      pending: [
        { test: "Liver FibroScan", due: "10 Dec 2026, 12:18 PM", where: "IDC" }
      ],

      visits: [
        { date: "2026-12-07", doctor: "Dr. Aamir Naseer", place: "Naseer Clinic, Dhoke Ali Akbar, Rawalpindi",
          found: "Written on the prescription: raised BMI, T2DM, HTN, fatty liver III, small (L) kidney stone, dyspepsia, BP not controlled, ? diet compliance. BP 150/95.",
          plan: "Medicines as listed. Tests advised: CBC, urea/creatinine, uric acid, HbA1c, liver FibroScan, anti-HCV, ECG." },
        { date: "2026-07-18", doctor: "IDC blood tests", place: "Islamabad Diagnostic Centre",
          found: "Tests on 18, 20 and 23 July 2026, shown as history on the 9 December report. The reason for these tests is not recorded.",
          plan: "Values are in the results tables." }
      ]
    },

    // ─────────────────────────────── AMMI ───────────────────────────────
    {
      id: "ammi",
      short: "Ammi",
      name: "Rubina Kausar",
      aka: "Robina Nadeem (at IDC)",
      age: 60,
      sex: "Female",
      ids: "IDC MRN K-8-49538",
      headline: "The doctor noted diabetes as uncontrolled; most blood results are still due",
      intro: "60-year-old woman, registered at IDC as Robina Nadeem. Tests on 9 December 2026, ordered by Dr. Aamir Naseer.",
      conditions: ["Type 2 diabetes", "High blood pressure", "Possible diabetic nerve damage (query on prescription)"],

      clinical: {
        sex: "F", allergies: "Not recorded",
        problems: [
          { term: "Type 2 diabetes mellitus", detail: "Rx 07/12/26: “T2DM uncontrolled”. HbA1c pending." },
          { term: "Hypertension", detail: "Listed on Rx 07/12/26. BP 120/70 mmHg at that visit." },
          { term: "? Diabetic peripheral neuropathy", detail: "Queried on Rx 07/12/26 (“? DPN”)." }
        ],
        findings: [
          "Urine R/E 09/12/26: glucose +++ and ketones trace (both marked “rechecked” by lab); SG 1.030; pH 5.0; protein, blood, nitrite, bilirubin negative; WBC 1–2/HPF; RBC nil.",
          "Rx 07/12/26 (2 days before this sample) includes an XR 10/5/1000 combination tablet whose name could not be read. If it contains an SGLT2 inhibitor, glycosuria is expected. Whether doses had been taken before the sample is not recorded."
        ],
        vitals: [
          { date: "2026-12-07", bp: "120/70", hr: "", wt: "67 kg (as read from margin)", note: "Clinic (from Rx)" }
        ],
        reports: []
      },

      summary: [
        { area: "Diabetes", status: "bad", value: "Uncontrolled", text: "This is the doctor's note on the 7 December prescription. Her HbA1c, due 10 December, will show the average over about 3 months." },
        { area: "Sugar in urine", status: "warn", value: "+++", text: "Sugar and a trace of ketones were found (the lab rechecked both). High blood sugar can cause this. So can some diabetes medicines (the SGLT2 type), which work by passing sugar into urine. Her new medicines were prescribed 2 days before the test and the first one's name is unclear, so let the doctor interpret this result." },
        { area: "Blood pressure", status: "good", value: "120/70", text: "One reading at the clinic on 7 December." },
        { area: "Nerves", status: "warn", value: "Query", text: "The prescription asks whether she has diabetic nerve damage (“? DPN”). Cobolmin is on her medicine list." },
        { area: "Urine, other", status: "good", value: "No signs of infection", text: "No pus cells, blood, protein or nitrite. The urine was concentrated (1.030); the lab notes that how much she drank affects this." }
      ],

      key: [
        { label: "Sugar in urine", scale: ["Neg", "Trace", "+", "++", "+++"], normal: 0, value: 4, date: "2026-12-09", show: "+++" },
        { label: "Ketones in urine", scale: ["Neg", "Trace", "+", "++", "+++"], normal: 0, value: 1, date: "2026-12-09", show: "Trace" },
        { label: "Blood pressure", sub: "top number, one clinic reading", unit: "mmHg", lo: 90, hi: 140, min: 90, max: 180, points: { "2026-12-07": 120 }, show: "120/70" },
        { ref: "Specific gravity", label: "Urine specific gravity", min: 1.000, max: 1.040 },
        { label: "HbA1c", pending: "Due 10 Dec, 2:30 PM" },
        { label: "Kidney function", pending: "Due 9 Dec, 8:30 PM" },
        { label: "Cholesterol", pending: "Due 9 Dec, 8:30 PM" },
        { label: "Liver (ALT)", pending: "Due 10 Dec, 2:30 PM" },
        { label: "Blood count", pending: "Due 10 Dec, 2:30 PM" }
      ],

      documents: [
        { title: "IDC urine report", date: "2026-12-09", kind: "Lab report", by: "Islamabad Diagnostic Centre", detail: "Urine R/E", pages: ["reports/img/2026-12-09_rubina_urine.png"], pdf: "reports/2026-12-09_rubina_IDC_urine-RE.pdf" },
        { title: "Prescription", date: "2026-12-07", kind: "Prescription", by: "Dr. Aamir Naseer, Naseer Clinic", detail: "Handwritten: diagnoses, medicines, tests advised", pages: ["scans/2026-12-07_rubina_rx_p1.png", "scans/2026-12-07_rubina_rx_p2_tests.png"] }
      ],

      medicines: [
        { name: "XR 10/5/1000 combination (name unclear, “Diafard Forte”?)", sure: false, what: "", for: "Not confirmed", when: ["Morning"], note: "1 tablet with breakfast" },
        { name: "Diamicron MR (30?)", sure: false, what: "Gliclazide (strength unclear)", for: "Diabetes", when: ["Morning"], note: "1 tablet before breakfast" },
        { name: "Glucophage XR 750", sure: true, what: "Metformin, extended release", for: "Diabetes", when: ["Night"], note: "1 tablet with dinner" },
        { name: "“Esitag 25”?", sure: false, what: "", for: "Not confirmed", when: ["Morning"], note: "1 tablet" },
        { name: "Cobolmin 1 mg SL", sure: true, what: "Methylcobalamin (vitamin B12), under the tongue", for: "Nerves", when: ["Afternoon"], note: "1 tablet under the tongue" },
        { name: "Sixth medicine (…50)", sure: false, what: "", for: "Not confirmed", when: ["Night"], note: "Instructions unclear; see photo" }
      ],

      results: [
        { group: "Urine (R/E)", rows: [
          ["Glucose", "sugar", "", "Negative", { "2026-12-09": "+++" }, null, null, "H"],
          ["Ketones", "", "", "Negative", { "2026-12-09": "Trace" }, null, null, "H"],
          ["Specific gravity", "concentration", "", "1.003 – 1.025", { "2026-12-09": 1.030 }, 1.003, 1.025],
          ["pH", "", "", "4.5 – 7.5", { "2026-12-09": 5.0 }, 4.5, 7.5],
          ["Protein", "", "", "Negative", { "2026-12-09": "Negative" }, null, null],
          ["Blood (haemoglobin)", "", "", "Negative", { "2026-12-09": "Negative" }, null, null],
          ["Nitrite", "", "", "Negative", { "2026-12-09": "Negative" }, null, null],
          ["Bilirubin", "", "", "Negative", { "2026-12-09": "Negative" }, null, null],
          ["Urobilinogen", "", "µmol/L", "3 – 25", { "2026-12-09": 3.4 }, 3, 25],
          ["Pus cells (WBC)", "", "/HPF", "0 – 5", { "2026-12-09": "1–2" }, null, null],
          ["RBC", "", "/HPF", "Nil", { "2026-12-09": "Nil" }, null, null],
          ["Epithelial cells", "", "/HPF", "0 – 10", { "2026-12-09": "1–2" }, null, null],
          ["Crystals / casts", "", "", "Nil", { "2026-12-09": "Nil" }, null, null]
        ], note: "The lab marked glucose and ketones as rechecked." }
      ],
      pending: [
        { test: "Lipid profile (cholesterol)", due: "9 Dec 2026, 8:30 PM", where: "IDC" },
        { test: "Kidney tests (RFTs)", due: "9 Dec 2026, 8:30 PM", where: "IDC" },
        { test: "HbA1c", due: "10 Dec 2026, 2:30 PM", where: "IDC" },
        { test: "CBC (blood count)", due: "10 Dec 2026, 2:30 PM", where: "IDC" },
        { test: "SGPT (ALT)", due: "10 Dec 2026, 2:30 PM", where: "IDC" }
      ],

      visits: [
        { date: "2026-12-07", doctor: "Dr. Aamir Naseer", place: "Naseer Clinic, Dhoke Ali Akbar, Rawalpindi",
          found: "Written on the prescription: T2DM uncontrolled, ? DPN, HTN. BP 120/70. “67 kg” written in the margin.",
          plan: "Medicines as listed. Tests advised: CBC, HbA1c, urea/creatinine, urine R/E, ALT, lipid profile." }
      ]
    }
  ]
};
