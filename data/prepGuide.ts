export type BulletItem = {
  label: string;
  body: string;
};

export type SectionContent = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: BulletItem[];
  note?: string;
};

export type Citation = {
  index: number;
  text: string;
  href: string;
};

export type CoverageRow = {
  place: string;
  eligibility: string;
  restrictions: string;
  cost: string;
};

export const hero = {
  title: "Pre-Exposure Prophylaxis (PrEP) Guide",
  subtitle: "Understanding a Key Strategy in HIV Prevention"
};

export const introSections: SectionContent[] = [
  {
    id: "why-this-matters",
    title: "Why This Matters",
    paragraphs: [
      "PrEP is one of the most effective tools for preventing HIV, but it only works when people know it exists, can access it, and are offered the right regimen for their situation.",
      "In Canada, PrEP should not be treated as a niche HIV clinic intervention; it belongs in primary care, sexual health, emergency follow-up, reproductive care, and harm reduction settings.",
      "The current Canadian guideline also makes it clear that it is reasonable to prescribe PrEP to adults and adolescents who request it. Clinicians are encouraged to bring it up during routine care when risk is identified. [1,2]"
    ]
  },
  {
    id: "what-prep-is",
    title: "What PrEP Is",
    paragraphs: [
      "Pre-exposure prophylaxis, or PrEP, involves taking antiretroviral medication before HIV exposure to prevent infection. It is highly effective when taken as prescribed.",
      "PrEP does not prevent other sexually transmitted and blood-borne infections, so it should be discussed as part of broader sexual health care rather than as a stand-alone pill. [1,3,4]"
    ]
  },
  {
    id: "who-should-be-offered-prep",
    title: "Who Should Be Offered PrEP",
    paragraphs: [
      "PrEP should be considered for patients with ongoing or anticipated HIV exposure risk. This includes patients with recent STIs, recurrent exposure without consistent barrier protection, multiple partners, partners of unknown HIV status, partners living with HIV without confirmed viral suppression, or injection substance use involving shared equipment. [1]"
    ]
  },
  {
    id: "who-can-prescribe-it",
    title: "Who Can Prescribe It",
    paragraphs: [
      "Any licensed healthcare provider in Canada can prescribe HIV PrEP. This does not require infectious diseases or HIV specialization, which is important for medical students and early learners, as it means PrEP belongs in ordinary clinical practice and not just specialist settings. [2]"
    ]
  }
];

export const regimenSections: SectionContent[] = [
  {
    id: "main-prep-options",
    title: "Main PrEP Options in Canada",
    bullets: [
      {
        label: "Daily oral TDF/FTC",
        body: "Tenofovir disoproxil fumarate/emtricitabine 300 mg/200 mg once daily is the main first-line oral option and the most established regimen. It is the most widely studied and the only PrEP product currently available in generic form in Canada, making it the most affordable option in many settings. [1]"
      },
      {
        label: "On-demand 2-1-1 TDF/FTC",
        body: "An event-based option for cisgender men and transgender women whose HIV risk is related to sex with cisgender men. The schedule is 2 tablets 2 to 24 hours before sex, then 1 tablet 24 hours later, then 1 more tablet 24 hours after that. If sex continues, the patient keeps taking 1 tablet every 24 hours until 2 doses after the last exposure. It is not recommended for exposures involving vaginal tissues or injection-related risk, and it should not be used in active hepatitis B because stopping and restarting can trigger flares. [1,3]"
      },
      {
        label: "Daily oral TAF/FTC",
        body: "Tenofovir alafenamide/emtricitabine 25 mg/200 mg once daily may be considered in some patients. It may be useful when kidney or bone health is a concern, but it is more expensive, not generic, and not broadly publicly reimbursed in many places. [1]"
      },
      {
        label: "Long-acting injectable cabotegravir",
        body: "Cabotegravir long-acting 600 mg IM is given in the ventrogluteal muscle, then repeated 1 month later, then every 2 months. An optional 28-day oral lead-in with cabotegravir 30 mg daily can be used to check tolerability, but it is not required. This is an important option for people who struggle with daily pills. [1]"
      }
    ]
  },
  {
    id: "how-to-choose",
    title: "How to Choose the Regimen",
    bullets: [
      {
        label: "Daily TDF/FTC",
        body: "The default, practical, first-choice regimen for many patients."
      },
      {
        label: "On-demand 2-1-1",
        body: "Useful when exposures are intermittent and the patient fits the population where it has evidence."
      },
      {
        label: "TAF/FTC",
        body: "Consider when renal or bone issues matter."
      },
      {
        label: "Injectable cabotegravir",
        body: "Best when adherence to pills is likely to be difficult but requires reliable follow-up for injections. [1]"
      }
    ]
  }
];

export const monitoringSections: SectionContent[] = [
  {
    id: "baseline-assessment",
    title: "Baseline Assessment Before Prescribing",
    paragraphs: [
      "Before starting PrEP, confirm HIV-negative status with the most sensitive locally available test, usually a fourth-generation HIV antigen-antibody test.",
      "Also check renal function, hepatitis A, B, and C status, syphilis, gonorrhea, chlamydia, and pregnancy where appropriate. Take a real sexual history in a nonjudgmental way and ask about partners, practices, protection, substance use, and injection exposures. [1,3,4]"
    ]
  },
  {
    id: "follow-up-after-start",
    title: "Follow-up After PrEP Starts",
    paragraphs: [
      "A practical follow-up structure is:"
    ],
    bullets: [
      {
        label: "1 month after starting",
        body: "Repeat HIV testing, assess tolerability, and reinforce adherence."
      },
      {
        label: "Every 3 to 4 months for oral PrEP",
        body: "Continue HIV testing and routine STI screening based on exposure sites."
      },
      {
        label: "Every 2 months for cabotegravir",
        body: "Repeat injections on schedule and perform HIV testing at each visit. [1,3]"
      }
    ],
    note: "HIV testing is done every 3 months on oral PrEP and with every injection on cabotegravir. STI screening should continue regularly, usually every 3 to 4 months, based on exposure sites."
  },
  {
    id: "renal-safety-monitoring",
    title: "Renal and Safety Monitoring",
    bullets: [
      {
        label: "TDF/FTC",
        body: "Not advised when eGFR is below 60 mL/min."
      },
      {
        label: "TAF/FTC",
        body: "Not advised when eGFR is below about 15 to 30 mL/min."
      }
    ],
    note: "For patients on TDF/FTC, creatinine is checked every 6 months if renal risk is low, and every 3 months if renal risk factors are present. TAF/FTC generally needs creatinine monitoring every 6 to 12 months. TDF can affect bone health, while TAF and cabotegravir may be associated with more weight gain. [1]"
  }
];

export const clinicalSections: SectionContent[] = [
  {
    id: "special-situations",
    title: "Special Situations",
    paragraphs: [
      "Patients with chronic hepatitis B need more thought, as stopping tenofovir-based medication can trigger hepatitis flares.",
      "Patients finishing PEP for sexual or needle-sharing exposure should be offered transition directly into PrEP if ongoing risk remains.",
      "Standard TDF-based PrEP can be offered in pregnancy, while TAF or cabotegravir should be a shared decision because of limited data. Standard PrEP regimens can also be used with gender-affirming hormones, although on-demand PrEP should be discussed carefully in people using feminizing hormones. [1]"
    ]
  },
  {
    id: "when-it-is-pep",
    title: "When It Is PEP, Not PrEP",
    paragraphs: [
      "If the exposure already happened, think PEP, not PrEP. HIV PEP should be started as soon as possible and no later than 72 hours after exposure, then continued for 28 days.",
      "The preferred regimens in the 2025 Canadian guideline are bictegravir/TAF/FTC once daily or dolutegravir 50 mg once daily plus TDF/FTC once daily. PEP is not indicated if the source is confirmed HIV negative or for sexual exposure to a partner living with HIV who has an undetectable viral load. [1,3,4]"
    ]
  },
  {
    id: "patient-counselling-points",
    title: "Patient Counselling Points",
    paragraphs: [
      "PrEP works best when taken as prescribed. It does not protect against gonorrhea, chlamydia, syphilis, hepatitis C, or pregnancy.",
      "Patients still need regular HIV and STI testing, plus counseling about condoms, harm reduction, and adherence. Vaccination should also be offered where appropriate, especially hepatitis A, hepatitis B, HPV, and mpox, following Canadian immunization guidance. [1,3,4,5]"
    ]
  },
  {
    id: "access-note",
    title: "Access Note",
    paragraphs: [
      "Coverage is different across provinces, territories, and private plans. It is advisable to say: “Coverage varies by province/territory and by private drug plan. Check local formularies or provincial HIV programs.” This approach helps prevent the information from becoming outdated quickly. [3,4]"
    ]
  }
];

export const citations: Citation[] = [
  {
    index: 1,
    text: "Tan DHS, Hull MW, Onyegbule SO, et al. Canadian guideline on HIV pre- and postexposure prophylaxis: 2025 update. CMAJ. 2025;197:E1374-E1391.",
    href: "https://www.cmaj.ca/content/197/41/E1374"
  },
  {
    index: 2,
    text: "Public Health Agency of Canada. HIV and AIDS: For health professionals. Canada.ca.",
    href: "https://www.canada.ca/en/public-health/services/diseases/hiv-aids/health-professionals.html"
  },
  {
    index: 3,
    text: "Public Health Agency of Canada. HIV factsheet: Biomedical prevention of HIV - PrEP and PEP. Canada.ca.",
    href: "https://www.canada.ca/en/public-health/services/publications/diseases-conditions/hiv-factsheet-biomedical-prevention-prep-pep.html"
  },
  {
    index: 4,
    text: "Public Health Agency of Canada. STBBI prevention guide: Biomedical prevention. Canada.ca.",
    href: "https://www.canada.ca/en/public-health/services/infectious-diseases/sexual-health-sexually-transmitted-infections/canadian-guidelines/stbbi-prevention-guide/biomedical.html"
  },
  {
    index: 5,
    text: "Public Health Agency of Canada. Canadian Immunization Guide. Canada.ca.",
    href: "https://www.canada.ca/en/public-health/services/canadian-immunization-guide.html"
  }
];

export const coverageRows: CoverageRow[] = [
  {
    place: "British Columbia",
    eligibility: "Must meet BC clinical risk criteria through the BC CfE program.",
    restrictions: "Not eligible for the no-cost pathway if they do not meet the BC CfE risk criteria.",
    cost: "$0 if eligible"
  },
  {
    place: "Alberta",
    eligibility: "Must have Alberta Health Care coverage and meet provincial clinical criteria for the public PrEP pathway.",
    restrictions: "Not eligible for the no-cost pathway if they do not meet criteria.",
    cost: "$0 if eligible"
  },
  {
    place: "Saskatchewan",
    eligibility: "Must be insured through Saskatchewan Health for the publicly covered generic TDF/FTC option.",
    restrictions: "People without Saskatchewan health insurance may still pay.",
    cost: "$0 for the covered generic option"
  },
  {
    place: "Manitoba",
    eligibility: "Must have an active Manitoba Health card and not be eligible for 100% coverage through another program.",
    restrictions: "International students and temporary foreign workers without Manitoba Health coverage are not eligible.",
    cost: "$0 under MEPP for eligible medications"
  },
  {
    place: "Ontario",
    eligibility: "Coverage depends on the plan. OHIP+ covers eligible people age 24 and under.",
    restrictions: "People age 25 to 64 without a private plan may still pay out of pocket.",
    cost: "Variable"
  },
  {
    place: "Quebec",
    eligibility: "Must be covered by RAMQ prescription drug insurance or private insurance.",
    restrictions: "People without RAMQ drug coverage may pay the full cost.",
    cost: "Variable"
  },
  {
    place: "New Brunswick",
    eligibility: "Coverage depends on being enrolled in an eligible New Brunswick Drug Plan.",
    restrictions: "People not enrolled in an eligible plan may still pay.",
    cost: "Variable"
  },
  {
    place: "Nova Scotia",
    eligibility: "Must be enrolled in a Nova Scotia Pharmacare program.",
    restrictions: "Not eligible if not enrolled in Pharmacare.",
    cost: "Variable"
  },
  {
    place: "Prince Edward Island",
    eligibility: "A physician or nurse practitioner must submit a request for the HIV Drug Program.",
    restrictions: "Not covered unless approved and registered.",
    cost: "$0 if approved"
  },
  {
    place: "Newfoundland and Labrador",
    eligibility: "Provincial criteria are risk-based.",
    restrictions: "People who do not meet the criteria may not be covered.",
    cost: "Variable"
  },
  {
    place: "Yukon",
    eligibility: "Full coverage listed for people with no private insurance.",
    restrictions: "People with private insurance may not qualify.",
    cost: "$0 if eligible"
  },
  {
    place: "Northwest Territories",
    eligibility: "Eligible residents are listed as having universal coverage.",
    restrictions: "Main restriction is territorial eligibility.",
    cost: "$0 if eligible"
  },
  {
    place: "Nunavut",
    eligibility: "Eligible residents with a valid Nunavut Health Care card.",
    restrictions: "Main restriction is territorial eligibility.",
    cost: "$0 if eligible"
  },
  {
    place: "Federal NIHB",
    eligibility: "Eligible First Nations and Inuit clients.",
    restrictions: "Not available to those not eligible under NIHB rules.",
    cost: "Usually covered if eligible"
  }
];
