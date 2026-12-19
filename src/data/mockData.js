// anader1 - fictional data used to populate the mock portal

export const COMPANY_NAME = "Some Pet Insurance Company";

// anader1 - source code link shown in the header
export const REPO_URL = "https://github.com/AaronNader96/gary-ai-chatbox";

// anader1 - logged-in member
export const member = {
  firstName: "Aaron",
  lastName: "Nader",
  memberId: "SPI-00482913",
};

// anader1 - the member's insured pet, used to personalize the demo chat
export const pet = {
  name: "Gary",
  breed: "Golden Retriever",
  age: "6 years",
  photo: "/images/gary.jpg", // anader1 - public domain photo from Wikimedia Commons
  weight: "71 lbs",
  targetWeight: "65–70 lbs",
  vet: "Riverbend Animal Hospital",
  vetPhone: "(555) 214-8890",
};

// anader1 - policy numbers shown in the claims summary
export const policy = {
  plan: "Accident & Illness",
  reimbursementRate: 90,
  deductible: 250,
  deductibleMet: 250,
};

// anader1 - claim history, newest first
export const claims = [
  {
    id: "CLM-24-10931",
    date: "Dec 2, 2026",
    reason: "Ear infection",
    billed: 312.4,
    reimbursed: 0,
    status: "Processing",
  },
  {
    id: "CLM-24-09412",
    date: "Oct 18, 2026",
    reason: "Annual exam & vaccines",
    billed: 228.0,
    reimbursed: 200.0,
    status: "Paid",
  },
  {
    id: "CLM-24-07755",
    date: "Aug 3, 2026",
    reason: "Torn dewclaw, urgent care",
    billed: 846.2,
    reimbursed: 761.58,
    status: "Paid",
  },
  {
    id: "CLM-24-05120",
    date: "May 27, 2026",
    reason: "Hot spot / skin allergy",
    billed: 455.0,
    reimbursed: 184.5,
    status: "Paid",
  },
  {
    id: "CLM-24-03302",
    date: "Mar 9, 2026",
    reason: "Grooming & nail trim",
    billed: 85.0,
    reimbursed: 0,
    status: "Not covered",
  },
];
