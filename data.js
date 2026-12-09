// Family health records. Edit this file to add visits, medicines and lab results.
// Dates are ISO (YYYY-MM-DD). Anything marked verify:true was read from handwriting
// and should be checked against the medicine box / original paper.

window.HEALTH_DATA = {
  updated: "2026-12-09",
  people: [
    {
      id: "nadeem",
      name: "Nadeem Ahsan",
      relation: "Father",
      sex: "M",
      ageAt: { age: 69, date: "2026-12-07" },
      conditions: [
        { name: "Type 2 diabetes (T2DM)", status: "active" },
        { name: "Hypertension (HTN), not controlled", status: "active" },
        { name: "Raised BMI / overweight", status: "active" },
        { name: "Fatty liver, grade III", status: "active" },
        { name: "Small left kidney stone", status: "active", verify: true },
        { name: "Dyspepsia", status: "active" },
        { name: "Sub-optimal diet compliance", status: "note" }
      ],
      vitals: [
        { date: "2026-12-07", type: "bp", sys: 150, dia: 95, source: "Naseer Clinic" }
      ],
      visits: [
        {
          date: "2026-12-07",
          doctor: "Dr. Aamir Naseer (MD, RMP)",
          place: "Naseer Clinic, Haroon Chowk, Dhoke Ali Akbar, Rawalpindi",
          note: "Physician & Surgeon; Senior Medical Officer (Cardiology), Shifa International Hospital",
          complaints: ["↑ BMI", "T2DM", "HTN — BP not controlled", "Fatty liver grade III", "Small (L) kidney stone", "Dyspepsia", "? Diet compliance"],
          findings: ["BP 150/95 mmHg"],
          scans: ["scans/2026-12-07_nadeem_rx_p1.webp", "scans/2026-12-07_nadeem_rx_p2_tests.webp"],
          testsOrdered: ["CBC", "Urea / Creatinine", "Uric acid", "HbA1c", "Liver FibroScan", "Anti-HCV antibodies", "ECG"]
        }
      ],
      medications: [
        { name: "Tab. Triforge 5/160/12.5", generic: "Amlodipine 5 mg + Valsartan 160 mg + Hydrochlorothiazide 12.5 mg", for: "Blood pressure", dose: "1 tablet in the morning", start: "2026-12-07", verify: true },
        { name: "Tab. Xenglu-Lin 10/5", generic: "Empagliflozin 10 mg + Linagliptin 5 mg", for: "Diabetes", dose: "1 tablet in the morning with breakfast", start: "2026-12-07", verify: true },
        { name: "Tab. Glucophage XR 1000", generic: "Metformin XR 1000 mg", for: "Diabetes", dose: "1 tablet with dinner", start: "2026-12-07", verify: true },
        { name: "Tab. Ganaton 50", generic: "Itopride 50 mg", for: "Dyspepsia / stomach", dose: "1 + 0 + 1, before meals", start: "2026-12-07", verify: true },
        { name: "Ispaghol husk", generic: "Psyllium husk", for: "Bowel / fibre", dose: "2 spoons at night", start: "2026-12-07" },
        { name: "Cap. Werden 30 (?)", generic: "Name unclear on paper", for: "—", dose: "As written on page 2 (check box)", start: "2026-12-07", verify: true },
        { name: "Tab. Neurobion Forte (?)", generic: "Vitamin B1/B6/B12", for: "Nerves / vitamins", dose: "1 + 0 + 1 (check)", start: "2026-12-07", verify: true }
      ]
    },
    {
      id: "rubina",
      name: "Rubina Kausar",
      altNames: ["Robina Nadeem"],
      relation: "Mother",
      sex: "F",
      ageAt: { age: 60, date: "2026-12-07" },
      conditions: [
        { name: "Type 2 diabetes (T2DM), uncontrolled", status: "active" },
        { name: "? Diabetic peripheral neuropathy (DPN)", status: "suspected" },
        { name: "Hypertension (HTN)", status: "active" }
      ],
      vitals: [
        { date: "2026-12-07", type: "bp", sys: 120, dia: 70, source: "Naseer Clinic" },
        { date: "2026-12-07", type: "weight", value: 67, unit: "kg", source: "Naseer Clinic", verify: true }
      ],
      visits: [
        {
          date: "2026-12-07",
          doctor: "Dr. Aamir Naseer (MD, RMP)",
          place: "Naseer Clinic, Haroon Chowk, Dhoke Ali Akbar, Rawalpindi",
          complaints: ["T2DM uncontrolled", "? DPN", "HTN"],
          findings: ["BP 120/70 mmHg", "Weight 67 kg"],
          scans: ["scans/2026-12-07_rubina_rx_p1.webp", "scans/2026-12-07_rubina_rx_p2_tests.webp"],
          rotate: [90, 90],
          testsOrdered: ["CBC", "HbA1c", "Urea / Creatinine", "Urine R/E", "ALT", "Lipid profile"]
        }
      ],
      medications: [
        { name: "Tab. (triple combo) XR 10/5/1000", generic: "SGLT2 + DPP-4 + Metformin XR combo — brand name unclear", for: "Diabetes", dose: "1 tablet in the morning with breakfast", start: "2026-12-07", verify: true },
        { name: "Tab. Diamicron MR", generic: "Gliclazide MR", for: "Diabetes", dose: "1 tablet in the morning before breakfast", start: "2026-12-07", verify: true },
        { name: "Tab. Glucophage XR", generic: "Metformin XR", for: "Diabetes", dose: "1 tablet with dinner", start: "2026-12-07", verify: true },
        { name: "Tab. (BP) 25", generic: "Name unclear on paper", for: "Blood pressure", dose: "1 tablet", start: "2026-12-07", verify: true },
        { name: "Tab. Cobolmin 1 mg SL", generic: "Methylcobalamin (vitamin B12), under the tongue", for: "Neuropathy", dose: "1 tablet under the tongue", start: "2026-12-07", verify: true },
        { name: "Tab. (6th item)", generic: "Name unclear on paper", for: "—", dose: "1 at night (check)", start: "2026-12-07", verify: true }
      ]
    }
  ],

  // Lab results. One entry per test per date. flag: "H" high, "L" low, "" normal.
  // Compact form: [panel, test, unit, normal range, {date: value}, lo, hi]. Flags are computed from lo/hi.
  labTable: {
    nadeem: {
      source: "IDC, Police Foundation Islamabad — MRN K-0-81647",
      rows: [
        ["Diabetes", "HbA1c", "%", "< 5.7 normal · ≥ 6.5 diabetic", { "2026-12-09": 9.1 }, null, 6.5],
        ["Diabetes", "Est. avg glucose (3 mo)", "mg/dL", "< 117", { "2026-12-09": 214 }, null, 140],
        ["Kidney (RFTs)", "Uric acid", "mg/dL", "3.4 - 7.2", { "2026-07-18": 7.3, "2026-12-09": 7.0 }, 3.4, 7.2],
        ["Kidney (RFTs)", "Blood urea", "mg/dL", "10 - 50", { "2026-07-18": 53, "2026-12-09": 52 }, 10, 50],
        ["Kidney (RFTs)", "BUN", "mg/dL", "6 - 23", { "2026-07-18": 24.8, "2026-12-09": 24.3 }, 6, 23],
        ["Kidney (RFTs)", "Creatinine", "mg/dL", "0.80 - 1.30", { "2026-07-18": 1.30, "2026-12-09": 1.10 }, 0.8, 1.3],
        ["Kidney (RFTs)", "eGFR", "mL/min/1.73m²", "> 60", { "2026-07-18": 58, "2026-12-09": 71 }, 60, null],
        ["Blood count (CBC)", "WBC", "/mm³", "4000 - 10000", { "2026-07-18": 19370, "2026-07-20": 14940, "2026-07-23": 13860, "2026-12-09": 9170 }, 4000, 10000],
        ["Blood count (CBC)", "RBC", "mil/mm³", "4.50 - 5.50", { "2026-07-18": 5.56, "2026-07-20": 5.42, "2026-07-23": 5.14, "2026-12-09": 5.44 }, 4.5, 5.5],
        ["Blood count (CBC)", "Haemoglobin", "g/dL", "13 - 17", { "2026-07-18": 15.0, "2026-07-20": 14.6, "2026-07-23": 13.8, "2026-12-09": 14.4 }, 13, 17],
        ["Blood count (CBC)", "Hematocrit", "%", "40 - 50", { "2026-07-18": 46, "2026-07-20": 45, "2026-07-23": 42, "2026-12-09": 44 }, 40, 50],
        ["Blood count (CBC)", "MCV", "fL", "83 - 101", { "2026-07-18": 83, "2026-07-20": 83, "2026-07-23": 82, "2026-12-09": 81 }, 83, 101],
        ["Blood count (CBC)", "MCH", "pg", "27 - 32", { "2026-07-18": 27, "2026-07-20": 27, "2026-07-23": 27, "2026-12-09": 27 }, 27, 32],
        ["Blood count (CBC)", "MCHC", "g/dL", "32 - 35", { "2026-07-18": 33, "2026-07-20": 32, "2026-07-23": 33, "2026-12-09": 33 }, 32, 35],
        ["Blood count (CBC)", "RDW-CV", "%", "11.6 - 15.0", { "2026-07-18": 14, "2026-07-20": 14, "2026-07-23": 14, "2026-12-09": 13 }, 11.6, 15],
        ["Blood count (CBC)", "Platelets", "/mm³", "150000 - 425000", { "2026-07-18": 248000, "2026-07-20": 192000, "2026-07-23": 223000, "2026-12-09": 328000 }, 150000, 425000],
        ["Blood count (CBC)", "Neutrophils", "%", "40 - 80", { "2026-07-18": 88, "2026-07-20": 82, "2026-07-23": 84, "2026-12-09": 59 }, 40, 80],
        ["Blood count (CBC)", "Lymphocytes", "%", "20 - 40", { "2026-07-18": 6, "2026-07-20": 14, "2026-07-23": 13, "2026-12-09": 33 }, 20, 40],
        ["Blood count (CBC)", "Monocytes", "%", "2 - 10", { "2026-07-18": 5, "2026-07-20": 4, "2026-07-23": 3, "2026-12-09": 5 }, 2, 10],
        ["Blood count (CBC)", "Eosinophils", "%", "1 - 6", { "2026-07-18": 1, "2026-07-20": 0, "2026-07-23": 0, "2026-12-09": 2 }, 1, 6],
        ["Blood count (CBC)", "Abs. neutrophils", "/mm³", "2000 - 7000", { "2026-07-18": 17046, "2026-07-20": 12251, "2026-07-23": 11642, "2026-12-09": 5410 }, 2000, 7000],
        ["Blood count (CBC)", "Abs. lymphocytes", "/mm³", "1000 - 3000", { "2026-07-18": 1162, "2026-07-20": 2092, "2026-07-23": 1802, "2026-12-09": 3050 }, 1000, 3000],
        ["Blood count (CBC)", "Abs. monocytes", "/mm³", "200 - 1000", { "2026-07-18": 968, "2026-07-20": 598, "2026-07-23": 416, "2026-12-09": 460 }, 200, 1000],
        ["Blood count (CBC)", "Abs. eosinophils", "/mm³", "20 - 500", { "2026-07-18": 194, "2026-07-20": 0, "2026-07-23": 0, "2026-12-09": 200 }, 20, 500],
        ["Infection screen", "Hepatitis C antibody (S/CO)", "S/CO", "< 1.0 negative", { "2026-12-09": 0.12 }, null, 1.0]
      ],
      notes: [
        { date: "2026-12-09", panel: "Blood count (CBC)", text: "Peripheral smear: lymphocytosis, microcytosis; platelets adequate." },
        { date: "2026-12-09", panel: "Infection screen", text: "Hepatitis C antibody NEGATIVE (0.12 S/CO)." },
        { date: "2026-12-09", panel: "ECG", text: "Sinus rhythm, rate 76/min, left axis deviation, otherwise normal intervals and ST/T. Comment: Normal ECG. (Dr. Farheen Jahangir Raja, Cardiologist)" },
        { date: "2026-12-09", panel: "Liver FibroScan", text: "In process at IDC; report expected 10 Dec 2026, 12:18 PM." },
        { date: "2026-07-18", panel: "History", text: "Earlier IDC tests 18–23 Jul 2026: high WBC (19,370 → 13,860) with high neutrophils, suggesting an infection at that time; eGFR 58 then." }
      ]
    },
    rubina: {
      source: "IDC, Police Foundation Islamabad — MRN K-8-49538",
      rows: [
        ["Urine (R/E)", "Specific gravity", "", "1.003 - 1.025", { "2026-12-09": 1.030 }, 1.003, 1.025],
        ["Urine (R/E)", "pH", "", "4.5 - 7.5", { "2026-12-09": 5.0 }, 4.5, 7.5],
        ["Urine (R/E)", "Glucose in urine", "", "Negative", { "2026-12-09": "+++" }, null, null, "H"],
        ["Urine (R/E)", "Ketones", "", "Negative", { "2026-12-09": "Trace" }, null, null, "H"],
        ["Urine (R/E)", "Protein", "", "Negative", { "2026-12-09": "Negative" }, null, null],
        ["Urine (R/E)", "Bilirubin", "", "Negative", { "2026-12-09": "Negative" }, null, null],
        ["Urine (R/E)", "Nitrite", "", "Negative", { "2026-12-09": "Negative" }, null, null],
        ["Urine (R/E)", "Blood (haemoglobin)", "", "Negative", { "2026-12-09": "Negative" }, null, null],
        ["Urine (R/E)", "Urobilinogen", "µmol/L", "3 - 25", { "2026-12-09": 3.4 }, 3, 25],
        ["Urine (R/E)", "Pus cells (WBC/HPF)", "", "0 - 5", { "2026-12-09": "1-2" }, null, null],
        ["Urine (R/E)", "RBC/HPF", "", "Nil", { "2026-12-09": "Nil" }, null, null],
        ["Urine (R/E)", "Epithelial cells", "", "0 - 10", { "2026-12-09": "1-2" }, null, null],
        ["Urine (R/E)", "Crystals / casts", "", "Nil", { "2026-12-09": "Nil" }, null, null]
      ],
      notes: [
        { date: "2026-12-09", panel: "Urine (R/E)", text: "Sugar in urine +++ and trace ketones (rechecked by lab), which fits uncontrolled diabetes. No infection, protein or blood. Urine concentrated (SG 1.030): drink more water. (Dr. Hajra Azhar)" },
        { date: "2026-12-09", panel: "Pending", text: "CBC, HbA1c, RFTs (urea/creatinine), SGPT (ALT) and lipid profile show 'Sample Pending' at IDC; reporting time 9–10 Dec 2026. Check the IDC portal and add results here." }
      ]
    }
  },
  labs: [],

  // Lab orders / invoices
  orders: [
    { person: "nadeem", date: "2026-12-09", lab: "IDC (Islamabad Diagnostic Centre)", invoice: "Rs 14,220", portal: "https://myidc.metacubes.net" },
    { person: "rubina", date: "2026-12-09", lab: "IDC (Islamabad Diagnostic Centre)", invoice: "Rs 7,525", portal: "https://myidc.metacubes.net" }
  ]
};

// Expand labTable into flat lab rows with H/L flags.
(function (D) {
  Object.entries(D.labTable).forEach(([person, t]) => {
    t.rows.forEach(([panel, test, unit, range, byDate, lo, hi, qf]) => {
      Object.entries(byDate).forEach(([date, value]) => {
        const flag = typeof value === "string" ? (qf || "") : hi != null && value > hi ? "H" : lo != null && value < lo ? "L" : "";
        D.labs.push({ person, date, panel, test, value, unit, range, flag, source: t.source });
      });
    });
  });
})(window.HEALTH_DATA);
