export interface Competency {
  id: string;
  category: string;
  title: string;
  description: string;
  evidence?: string;
  inPractice?: string;
  nmcFramework?: string;
}

export interface Resource {
  id: string;
  category: string;
  title: string;
  description: string;
  url: string;
  type: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  category: string;
}

export const COMPETENCY_CATEGORIES = [
  "Clinical Skills",
  "Professional Conduct",
  "Documentation and Record Keeping",
  "Communication",
  "Health and Safety",
];

export const COMPETENCIES: Competency[] = [
  // Clinical Skills
  {
    id: "cs1",
    category: "Clinical Skills",
    title: "Basic Life Support (BLS)",
    description: "Demonstrate competency in adult and paediatric BLS, including CPR and use of AED.",
    evidence: "Attend a BLS/resuscitation skills session and obtain sign-off from your practice supervisor. Keep the completion certificate as evidence.",
    inPractice: "You may be asked to assist during a cardiac arrest call. Know the resuscitation trolley location, how to call the crash team, and your role as a first responder.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 3 — Assessing needs and planning care; Platform 4 — Providing and evaluating care.",
  },
  {
    id: "cs2",
    category: "Clinical Skills",
    title: "Vital Signs Assessment",
    description: "Accurately measure and record blood pressure, pulse, temperature, respiratory rate, and SpO2.",
    evidence: "Document three supervised observations of a full set of vital signs in your practice assessment document (PAD), with supervisor sign-off.",
    inPractice: "Take observations at the start of each shift on allocated patients. Know normal ranges, and escalate any that fall outside them using NEWS2.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4.2 — Recognise and respond to deteriorating patients.",
  },
  {
    id: "cs3",
    category: "Clinical Skills",
    title: "Medication Administration",
    description: "Safely administer oral, topical, and injectable medications following the five rights of medication safety.",
    evidence: "Supervised medication rounds with sign-off. Log at least five witnessed administrations covering oral, topical, and one other route.",
    inPractice: "Always verify patient identity with two identifiers, check the MAR against the prescription, and document administration immediately.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4.17 — Administer medications safely and effectively.",
  },
  {
    id: "cs4",
    category: "Clinical Skills",
    title: "Wound Assessment and Dressing",
    description: "Assess wound healing stages, select appropriate dressings, and perform aseptic non-touch technique (ANTT).",
    evidence: "Carry out three supervised wound assessments and dressing changes; document wound type, healing stage, and dressing selected in patient notes.",
    inPractice: "Use the TIME wound assessment framework (Tissue, Infection/Inflammation, Moisture, Edge). Never touch key parts of sterile equipment.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4.5 — Managing tissue viability and wound care.",
  },
  {
    id: "cs5",
    category: "Clinical Skills",
    title: "Venepuncture",
    description: "Perform blood sampling using correct technique, patient identification, and specimen labelling.",
    evidence: "Complete three supervised venepunctures with patient identification check, correct labelling, and documentation. Keep sign-off in your PAD.",
    inPractice: "Confirm patient allergies before applying tourniquet. Label specimens at the bedside immediately after collection — never pre-label.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4 — Providing and evaluating care.",
  },
  {
    id: "cs6",
    category: "Clinical Skills",
    title: "Cannulation",
    description: "Insert a peripheral IV cannula following correct procedure and document appropriately.",
    evidence: "Three supervised cannulations with documentation of site, gauge, flush, and patient consent in the clinical notes.",
    inPractice: "Document insertion date, time, and site on the cannula label. Assess cannula site at every drug round for signs of phlebitis.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4 — Providing and evaluating care.",
  },
  {
    id: "cs7",
    category: "Clinical Skills",
    title: "Urinalysis and Catheter Care",
    description: "Perform urinalysis and demonstrate appropriate catheter insertion and maintenance care.",
    evidence: "Document supervised urinalysis with interpretation and at least two catheter care episodes with supervisor sign-off.",
    inPractice: "Dipstick results must be interpreted in clinical context — nitrites and leucocytes alone do not confirm UTI. Follow trust catheter passport policy.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4.6 — Managing urinary catheter care.",
  },
  {
    id: "cs8",
    category: "Clinical Skills",
    title: "Nasogastric Tube Management",
    description: "Assist with NG tube insertion, verify placement, and manage feeds safely.",
    evidence: "Witnessed NG insertion and pH check with supervisor sign-off; document placement verification before any use in patient notes.",
    inPractice: "NEVER administer feed or medication without pH confirmation (pH ≤5.5) or X-ray confirmation. Document every verification.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4 — Providing and evaluating care.",
  },
  {
    id: "cs9",
    category: "Clinical Skills",
    title: "ECG Recording",
    description: "Perform a 12-lead ECG accurately and identify lead placement.",
    evidence: "Three supervised 12-lead ECG recordings with correct lead placement, documented in your PAD.",
    inPractice: "Patient should be supine and still. Correct limb lead placement: RA (right arm), LA (left arm), RL (right leg), LL (left leg). Chest leads V1–V6 follow sternal and rib landmarks.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4 — Providing and evaluating care.",
  },
  {
    id: "cs10",
    category: "Clinical Skills",
    title: "Oxygen Therapy",
    description: "Select and apply appropriate oxygen delivery devices, titrate flow to target saturations.",
    evidence: "Supervised oxygen prescription, device selection, and administration documented in your PAD with rationale noted.",
    inPractice: "Oxygen is a drug and must be prescribed. Target saturations 94–98% for most patients; 88–92% for COPD patients at risk of hypercapnic respiratory failure.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4.2 — Recognise and respond to deteriorating patients.",
  },

  // Professional Conduct
  {
    id: "pc1",
    category: "Professional Conduct",
    title: "NMC/HCPC Code of Conduct",
    description: "Demonstrate understanding of and adherence to professional regulatory standards.",
    evidence: "Written reflection on a placement experience where professional values were tested, linked to specific clauses of the NMC Code or HCPC Standards.",
    inPractice: "Familiarise yourself with the four themes of the NMC Code: Prioritise people, Practise effectively, Preserve safety, Promote professionalism and trust.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 1 — Being an accountable professional.",
  },
  {
    id: "pc2",
    category: "Professional Conduct",
    title: "Confidentiality and Data Protection",
    description: "Maintain patient confidentiality and comply with GDPR and NHS data protection policies.",
    evidence: "Complete Information Governance e-learning module; write a brief reflection on a situation where confidentiality was a consideration.",
    inPractice: "Never discuss patients in public spaces. Lock computer screens when leaving workstations. Do not photograph patients or clinical areas with personal devices.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 1.4 — Act in the best interests of people, putting them first.",
  },
  {
    id: "pc3",
    category: "Professional Conduct",
    title: "Dress Code and Uniform Policy",
    description: "Adhere to placement and trust uniform policies, including bare-below-the-elbow requirements.",
    evidence: "No formal evidence required. Your practice supervisor will note any concerns about uniform standards during assessment meetings.",
    inPractice: "Remove watches, rings, and nail varnish before clinical contact. Hair above collar length must be tied back. Follow trust-specific colour-coded uniform requirements.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 1 — Being an accountable professional.",
  },
  {
    id: "pc4",
    category: "Professional Conduct",
    title: "Punctuality and Attendance",
    description: "Maintain reliable attendance, report absences through correct channels, and meet shift commitments.",
    evidence: "Attendance log signed off in your PAD. Absence should be reported to the placement area and university as per the student placement policy.",
    inPractice: "Arrive 5–10 minutes before your shift starts. If absent, contact the ward and the university placement team before the shift begins — not after.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 1 — Being an accountable professional.",
  },
  {
    id: "pc5",
    category: "Professional Conduct",
    title: "Reflective Practice",
    description: "Engage in structured reflection using Gibbs or similar frameworks to improve clinical practice.",
    evidence: "At least two written reflections using Gibbs' Reflective Cycle or the 4Cs framework, linked to specific learning outcomes in your PAD.",
    inPractice: "Use the WHAT, SO WHAT, NOW WHAT structure for quick reflections after significant clinical experiences. More formal reflections should use the full Gibbs cycle.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 1.8 — Demonstrate the knowledge, skills and ability to think critically.",
  },
  {
    id: "pc6",
    category: "Professional Conduct",
    title: "Equality and Diversity",
    description: "Provide person-centred care that respects individual needs, values, and protected characteristics.",
    evidence: "Reflection on adapting care for a patient with specific cultural, religious, or individual needs, linked to the Equality Act 2010.",
    inPractice: "Ask patients about their preferences, not just their diagnosis. Consider language barriers, cultural practices around food and prayer, and any disabilities when planning care.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 1.3 — Demonstrate an understanding of, and the ability to, challenge or report discriminatory behaviour.",
  },

  // Documentation and Record Keeping
  {
    id: "dr1",
    category: "Documentation and Record Keeping",
    title: "Clinical Note Writing",
    description: "Write clear, accurate, and contemporaneous clinical notes using SOAP or equivalent format.",
    evidence: "Three supervised entries in patient records signed off by your practice supervisor.",
    inPractice: "Every entry must include date, time, your name, designation, and a legible signature. Use SOAP (Subjective, Objective, Assessment, Plan) or your trust's preferred format.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 1.18 — Maintain accurate, legible, contemporaneous and complete records of all nursing care.",
  },
  {
    id: "dr2",
    category: "Documentation and Record Keeping",
    title: "Fluid Balance Charting",
    description: "Accurately record fluid intake and output, recognise and escalate imbalances.",
    evidence: "Document three supervised fluid balance charts with supervisor sign-off, noting total 24-hour balance.",
    inPractice: "Record all input (oral, IV, NG) and output (urine, drain, vomit, stoma). A negative balance may indicate inadequate resuscitation; a positive balance may indicate fluid overload.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4.2 — Recognise and respond to deteriorating patients.",
  },
  {
    id: "dr3",
    category: "Documentation and Record Keeping",
    title: "NEWS2 Scoring",
    description: "Calculate National Early Warning Score 2, interpret results, and escalate according to trust protocol.",
    evidence: "Document five supervised NEWS2 calculations with correct response escalation recorded, signed off in your PAD.",
    inPractice: "Score ≥5 or any single parameter score of 3 requires urgent review. A score ≥7 requires emergency assessment. Know your ward's escalation pathway.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4.2 — Recognise and respond to deteriorating patients.",
  },
  {
    id: "dr4",
    category: "Documentation and Record Keeping",
    title: "Medication Administration Record (MAR)",
    description: "Complete MAR charts accurately, document omissions, and follow prescription guidelines.",
    evidence: "Supervised completion of a MAR with correct documentation of administrations and one documented omission code, signed off by supervisor.",
    inPractice: "Never pre-sign a MAR before administering medication. Code any omissions correctly (e.g. 'O' for omitted, 'W' for withheld) with a reason documented.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4.17 — Administer medicines safely and effectively.",
  },
  {
    id: "dr5",
    category: "Documentation and Record Keeping",
    title: "Incident and Adverse Event Reporting",
    description: "Identify reportable incidents and complete Datix or equivalent incident reporting systems.",
    evidence: "Completion of the trust Datix/incident reporting e-learning module, or a supervised incident form completion with supervisor sign-off.",
    inPractice: "A near miss is as reportable as an actual incident. Student nurses CAN and SHOULD report incidents. Incident reporting is not about blame — it is about patient safety.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 1.16 — Raise concerns immediately whenever vulnerable people are at risk.",
  },

  // Communication
  {
    id: "cm1",
    category: "Communication",
    title: "SBAR Handover",
    description: "Use the Situation, Background, Assessment, Recommendation framework for effective clinical handover.",
    evidence: "Three supervised handovers using the SBAR framework, documented and signed off in your PAD.",
    inPractice: "Prepare your SBAR before calling a senior. Know the patient's baseline, current concern, your assessment, and what you are asking for — be specific.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 2.10 — Use a range of communication methods to support people.",
  },
  {
    id: "cm2",
    category: "Communication",
    title: "Patient-Centred Communication",
    description: "Communicate clearly, compassionately, and accessibly with patients and families across diverse needs.",
    evidence: "Reflection on a patient interaction, demonstrating active listening, adapted communication style, and person-centred approach.",
    inPractice: "Use open questions, allow silence, and check understanding. Adapt your language for health literacy level. Always introduce yourself and explain what you are doing.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 2 — Promoting health and preventing ill health.",
  },
  {
    id: "cm3",
    category: "Communication",
    title: "Interdisciplinary Team Working",
    description: "Collaborate effectively with the multidisciplinary team, contributing appropriately to ward rounds and handovers.",
    evidence: "Supervisor observation sign-off confirming participation in MDT communication during ward rounds or handover.",
    inPractice: "Know the roles within the MDT. Contribute relevant observations from your nursing assessment when asked. Follow up on actions allocated to you.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 5 — Leading and managing nursing care.",
  },
  {
    id: "cm4",
    category: "Communication",
    title: "Breaking Difficult News",
    description: "Support patients and families receiving distressing information with empathy and appropriate signposting.",
    evidence: "Reflection on a clinical situation involving difficult news, demonstrating emotional support skills and appropriate escalation.",
    inPractice: "Your role as a student is to support, not to break news unless supervised. Offer presence, use a private space, and signpost to ward social workers or chaplaincy services.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 2.7 — Communicate effectively to support people's health and wellbeing.",
  },
  {
    id: "cm5",
    category: "Communication",
    title: "Consent and Capacity",
    description: "Understand the Mental Capacity Act and apply principles of informed consent in clinical practice.",
    evidence: "Complete the Mental Capacity Act e-learning module; write a brief reflection on a patient situation where capacity considerations were relevant.",
    inPractice: "Assume capacity unless there is evidence to the contrary. The four-stage MCA test: 1. Understand 2. Retain 3. Weigh up 4. Communicate a decision.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 1.4 — Act in the best interests of people at all times.",
  },

  // Health and Safety
  {
    id: "hs1",
    category: "Health and Safety",
    title: "Infection Prevention and Control",
    description: "Apply standard precautions, hand hygiene (5 moments), and isolation procedures correctly.",
    evidence: "Complete IPC mandatory e-learning with certificate; supervisor observation sign-off on hand hygiene technique.",
    inPractice: "The 5 Moments: Before patient contact, before aseptic procedure, after body fluid exposure, after patient contact, after contact with patient's surroundings.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4.4 — Prevent and control infection.",
  },
  {
    id: "hs2",
    category: "Health and Safety",
    title: "Manual Handling",
    description: "Use correct moving and handling techniques, utilise equipment safely, and complete risk assessments.",
    evidence: "Complete manual handling e-learning and attend a practical session; document equipment used in patient care during placement.",
    inPractice: "Always conduct a moving and handling risk assessment before moving a patient. Use hoists, slide sheets, and transfer boards rather than manual lifting.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4 — Providing and evaluating care.",
  },
  {
    id: "hs3",
    category: "Health and Safety",
    title: "Sharps and Waste Disposal",
    description: "Safely dispose of sharps, clinical waste, and hazardous materials according to trust policy.",
    evidence: "Supervisor observation sign-off following witnessed correct sharps disposal. Complete waste management e-learning if required by your trust.",
    inPractice: "The person who uses a sharp is responsible for its safe disposal — never pass a used sharp to someone else. Never re-sheath needles. Use sharps bin at point of care.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 4.4 — Prevent and control infection.",
  },
  {
    id: "hs4",
    category: "Health and Safety",
    title: "Fire Safety",
    description: "Know the trust fire evacuation procedure, location of fire exits, and correct use of fire extinguishers.",
    evidence: "Complete fire safety e-learning module with certificate. Note fire exit locations on your first shift induction.",
    inPractice: "Remember RACE: Remove, Alarm, Contain, Evacuate. On a ward, prioritise moving patients to adjacent fire compartment rather than out of the building.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 1 — Being an accountable professional.",
  },
  {
    id: "hs5",
    category: "Health and Safety",
    title: "Safeguarding Adults and Children",
    description: "Recognise indicators of abuse or neglect and follow the correct safeguarding referral pathway.",
    evidence: "Complete safeguarding Level 2 e-learning with certificate; write a reflection on the safeguarding principles applicable to a clinical scenario.",
    inPractice: "If you have a concern, tell your mentor or practice supervisor that day. You are not required to investigate — you are required to report. Document concerns factually.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 1.16 — Raise concerns immediately whenever people are at risk.",
  },
  {
    id: "hs6",
    category: "Health and Safety",
    title: "Lone Working Policy",
    description: "Understand and follow trust guidelines for lone working and personal safety in clinical settings.",
    evidence: "Read and sign the trust lone working policy. Complete lone working e-learning if provided.",
    inPractice: "As a student, you should not be in lone working situations without supervisor knowledge. Always inform your team if you are leaving the clinical area.",
    nmcFramework: "NMC Future Nurse Proficiencies Platform 1 — Being an accountable professional.",
  },
];

export const RESOURCE_CATEGORIES = [
  "Placement Preparation",
  "Clinical Frameworks",
  "NHS Guidelines",
  "Professional Standards",
];

export const RESOURCES: Resource[] = [
  // Placement Preparation
  {
    id: "r1",
    category: "Placement Preparation",
    title: "NHS Placement — Allied Health Professions",
    description: "Official Health Education England guidance covering what to expect on your first clinical placement, including supervisor expectations and learning frameworks.",
    url: "https://www.hee.nhs.uk/our-work/allied-health-professions",
    type: "Guide",
  },
  {
    id: "r2",
    category: "Placement Preparation",
    title: "Northumbria University Health and Life Sciences",
    description: "Student resources for clinical placement preparation including pre-placement information, programme support, and welfare contacts at Northumbria University.",
    url: "https://www.northumbria.ac.uk/about-us/our-schools/school-of-healthcare-and-nursing-sciences/placements/",
    type: "University Resource",
  },
  {
    id: "r3",
    category: "Placement Preparation",
    title: "NHS Learning Hub — Mandatory Training Modules",
    description: "Complete your mandatory e-learning modules including infection control, fire safety, manual handling, and information governance via the NHS Learning Hub.",
    url: "https://www.e-lfh.org.uk/programmes/statutory-and-mandatory-training/",
    type: "E-Learning",
  },
  {
    id: "r4",
    category: "Placement Preparation",
    title: "NMC Standards for Student Supervision and Assessment",
    description: "NMC standards defining the roles of practice supervisors, practice assessors, and academic assessors for student nurses and midwives on placement.",
    url: "https://www.nmc.org.uk/standards-for-education-and-training/standards-for-student-supervision-and-assessment/",
    type: "NMC Standard",
  },

  // Clinical Frameworks
  {
    id: "r5",
    category: "Clinical Frameworks",
    title: "NEWS2 Clinical Guide — Royal College of Physicians",
    description: "Royal College of Physicians guidance on using the National Early Warning Score 2 system for monitoring and escalating patient deterioration across NHS settings.",
    url: "https://www.rcp.ac.uk/resources/national-early-warning-score-news-2/",
    type: "Clinical Tool",
  },
  {
    id: "r6",
    category: "Clinical Frameworks",
    title: "SBAR Communication Tool — NHS England",
    description: "NHS England implementation and training guide for the Situation, Background, Assessment, Recommendation structured communication framework.",
    url: "https://www.england.nhs.uk/improvement-hub/wp-content/uploads/sites/44/2017/11/SBAR-Implementation-and-Training-Guide.pdf",
    type: "Framework",
  },
  {
    id: "r7",
    category: "Clinical Frameworks",
    title: "Gibbs Reflective Cycle",
    description: "Guide to using Gibbs' (1988) reflective cycle for professional development, with worked clinical examples for nursing and allied health students.",
    url: "https://www.ed.ac.uk/reflection/reflectors-toolkit/reflecting-on-experience/gibbs-reflective-cycle",
    type: "Framework",
  },
  {
    id: "r8",
    category: "Clinical Frameworks",
    title: "Mental Capacity Act 2005 Code of Practice",
    description: "Statutory guidance on the Mental Capacity Act, covering assessment of capacity, best interests decisions, and advance decisions.",
    url: "https://www.gov.uk/government/publications/mental-capacity-act-code-of-practice",
    type: "Legal Framework",
  },

  // NHS Guidelines
  {
    id: "r9",
    category: "NHS Guidelines",
    title: "NICE Clinical Guidelines Portal",
    description: "Access the full library of National Institute for Health and Care Excellence clinical guidelines relevant to your specialty area.",
    url: "https://www.nice.org.uk/guidance",
    type: "Clinical Guidelines",
  },
  {
    id: "r10",
    category: "NHS Guidelines",
    title: "Standard Principles — Preventing Hospital-Acquired Infections",
    description: "Government guidance on standard principles for preventing hospital-acquired infections, including hand hygiene, PPE, and catheter management.",
    url: "https://www.england.nhs.uk/national-infection-prevention-and-control-manual-nipcm-for-england/",
    type: "Policy",
  },
  {
    id: "r11",
    category: "NHS Guidelines",
    title: "Five Moments for Hand Hygiene — WHO",
    description: "World Health Organisation guide to the five moments for hand hygiene in clinical settings, with evidence base and implementation resources.",
    url: "https://www.who.int/campaigns/world-hand-hygiene-day",
    type: "WHO Guidance",
  },
  {
    id: "r12",
    category: "NHS Guidelines",
    title: "BNF — British National Formulary",
    description: "The definitive UK reference for prescribing, dispensing, and administering medicines, freely accessible to registered healthcare students.",
    url: "https://bnf.nice.org.uk/",
    type: "Reference",
  },

  // Professional Standards
  {
    id: "r13",
    category: "Professional Standards",
    title: "NMC Future Nurse: Standards of Proficiency",
    description: "The NMC standards of proficiency for registered nurses, setting out the knowledge and skills all future nurses must demonstrate.",
    url: "https://www.nmc.org.uk/globalassets/sitedocuments/education-standards/future-nurse-proficiencies.pdf",
    type: "NMC Standard",
  },
  {
    id: "r14",
    category: "Professional Standards",
    title: "HCPC Standards of Proficiency",
    description: "Health and Care Professions Council standards of proficiency for allied health professionals across all regulated AHP groups.",
    url: "https://www.hcpc-uk.org/standards/standards-of-proficiency/",
    type: "HCPC Standard",
  },
  {
    id: "r15",
    category: "Professional Standards",
    title: "NHS Constitution for England",
    description: "Core values, rights, and responsibilities underpinning all NHS services, essential reading for all students entering NHS placement.",
    url: "https://www.gov.uk/government/publications/the-nhs-constitution-for-england",
    type: "Policy Document",
  },
  {
    id: "r16",
    category: "Professional Standards",
    title: "Equality Act 2010 — Healthcare Applications",
    description: "Guidance on how the Equality Act 2010 applies to healthcare settings, including reasonable adjustments and protected characteristics.",
    url: "https://www.equalityhumanrights.com/en/equality-act/equality-act-2010",
    type: "Legal Guidance",
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  { id: "g1", term: "Aetiology", definition: "The cause, set of causes, or manner of causation of a disease or condition.", category: "Clinical" },
  { id: "g2", term: "ANTT (Aseptic Non-Touch Technique)", definition: "A clinical practice framework used to prevent contamination of sterile equipment and body sites during clinical procedures such as wound dressing and IV access.", category: "Infection Control" },
  { id: "g3", term: "Bradycardia", definition: "A resting heart rate below 60 beats per minute. May be normal in athletes, but can indicate cardiac or metabolic pathology in clinical settings.", category: "Cardiovascular" },
  { id: "g4", term: "Cannula (Peripheral IV Cannula)", definition: "A short, flexible tube inserted into a peripheral vein to allow administration of fluids, medications, or blood products.", category: "Clinical Skills" },
  { id: "g5", term: "Comorbidity", definition: "The simultaneous presence of two or more chronic diseases or conditions in a patient.", category: "Clinical" },
  { id: "g6", term: "Crepitus", definition: "A crackling or grating sound/sensation under the skin or joints, or in the lungs — can indicate subcutaneous emphysema, fracture, or crepitant lung disease.", category: "Assessment" },
  { id: "g7", term: "Diuresis", definition: "Increased or excessive production of urine, which may be natural or induced by diuretic medications to manage fluid overload.", category: "Renal" },
  { id: "g8", term: "Dyspnoea", definition: "Shortness of breath or difficulty breathing, subjectively experienced by the patient. A key symptom in respiratory and cardiac conditions.", category: "Respiratory" },
  { id: "g9", term: "Erythema", definition: "Redness of the skin caused by dilation of superficial capillaries, often associated with inflammation, infection, or allergic reaction.", category: "Dermatology" },
  { id: "g10", term: "Haemostasis", definition: "The physiological process that stops bleeding by forming a platelet and fibrin clot at a site of vascular injury.", category: "Haematology" },
  { id: "g11", term: "Hypoxia", definition: "Deficiency in the amount of oxygen reaching body tissues. In clinical practice, identified by SpO2 below 94% (or 88-92% for patients with COPD).", category: "Respiratory" },
  { id: "g12", term: "Iatrogenic", definition: "Relating to illness, symptoms, or conditions caused inadvertently by medical treatment or diagnostic procedures.", category: "Clinical" },
  { id: "g13", term: "Idiopathic", definition: "Arising spontaneously or from an obscure or unknown cause. Used when no identifiable underlying cause can be found for a condition.", category: "Clinical" },
  { id: "g14", term: "NEWS2 (National Early Warning Score 2)", definition: "A standardised clinical scoring system used across NHS trusts to detect and respond to patient deterioration, based on six physiological parameters.", category: "Assessment" },
  { id: "g15", term: "Oedema", definition: "Swelling caused by excess fluid trapped in the body's tissues. Common in the lower limbs and associated with heart failure, renal disease, and hypoalbuminaemia.", category: "Clinical" },
  { id: "g16", term: "Palliative Care", definition: "A holistic approach to care focused on improving quality of life for patients and families facing life-limiting illness, addressing physical, psychological, social, and spiritual needs.", category: "Speciality" },
  { id: "g17", term: "PRN (Pro Re Nata)", definition: "Latin for 'as needed'. A prescribing term indicating medication should be given when required based on patient symptoms, rather than on a fixed schedule.", category: "Pharmacology" },
  { id: "g18", term: "Pyrexia", definition: "A body temperature above the normal range (typically above 37.5°C), indicating fever. An important clinical sign of infection or systemic inflammation.", category: "Clinical" },
  { id: "g19", term: "SBAR", definition: "Situation, Background, Assessment, Recommendation — a structured communication framework used during handovers and escalation of clinical concerns.", category: "Communication" },
  { id: "g20", term: "Sepsis", definition: "A life-threatening organ dysfunction caused by a dysregulated host response to infection. Identified using the Sepsis Six pathway; time-critical treatment is essential.", category: "Emergency" },
  { id: "g21", term: "SpO2 (Oxygen Saturation)", definition: "The percentage of haemoglobin in arterial blood that is saturated with oxygen, measured non-invasively by pulse oximetry. Normal range is 95–100%.", category: "Respiratory" },
  { id: "g22", term: "Tachycardia", definition: "A resting heart rate above 100 beats per minute. May indicate dehydration, infection, anaemia, cardiac dysrhythmia, or pain.", category: "Cardiovascular" },
  { id: "g23", term: "Triage", definition: "The process of sorting and prioritising patients for treatment based on the urgency of their condition, most commonly used in emergency settings.", category: "Emergency" },
  { id: "g24", term: "Venepuncture", definition: "The puncture of a vein, typically to obtain a blood sample for laboratory analysis or to administer intravenous therapy.", category: "Clinical Skills" },
  { id: "g25", term: "Contraindication", definition: "A specific situation or condition in which a drug, procedure, or surgery should not be used because it may be harmful to the patient.", category: "Pharmacology" },
];

export const PROGRAMMES = [
  "Nursing (Adult)",
  "Nursing (Mental Health)",
  "Nursing (Child)",
  "Nursing (Learning Disability)",
  "Physiotherapy",
  "Occupational Therapy",
  "Radiography (Diagnostic)",
  "Radiography (Therapeutic)",
  "Paramedic Science",
  "Biomedical Science",
  "Operating Department Practice",
  "Midwifery",
  "Speech and Language Therapy",
  "Dietetics",
  "Other Health Programme",
];
