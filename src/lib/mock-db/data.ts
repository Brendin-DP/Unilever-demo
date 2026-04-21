import { defaultVisibleColumnIds } from "@/lib/mock-db/columns";

export type TalentRow = Record<string, string | number | boolean>;

const names = [
  "Michael Scott",
  "Tod Packer",
  "Robert California",
  "Toby Flenderson",
  "Angela Martin",
  "Darryl Philbin",
  "Jim Halpert",
  "Pam Beesly",
  "Dwight Schrute",
  "Oscar Martinez",
  "Kelly Kapoor",
  "Stanley Hudson",
];

const countries = ["South Africa", "United Kingdom", "Netherlands", "Brazil", "Germany", "India"];
const divisions = ["Building Products", "Nutrition", "Beauty & Wellbeing", "Ice Cream", "Personal Care"];
const functions = ["Supply Chain", "Finance", "Marketing", "Human Resources", "Sales", "R&D"];
const subFunctions = ["Operations", "Business Partnering", "Digital", "Factory", "Category", "Capability"];

const text = {
  journey: "Steady progression across regional and global roles with increasing team complexity.",
  aspirations: "Lead a broader cross-country portfolio with stronger transformation ownership.",
  development: "Executive storytelling, ambiguity leadership and deeper external customer exposure.",
  reflection: "Strong operator profile with growing strategic breadth and collaboration impact.",
};

function score(base: number, variance: number, index: number) {
  const v = base + ((index * 7) % variance) / 10;
  return Number(v.toFixed(2));
}

export const talentRows: TalentRow[] = Array.from({ length: 72 }, (_, i) => {
  const name = names[i % names.length];
  const division = divisions[i % divisions.length];
  const fn = functions[i % functions.length];
  const subFn = subFunctions[(i + 2) % subFunctions.length];
  const workLevel = ["WL2", "WL3", "WL4", "WL5"][i % 4];

  return {
    workdayId: `WD-${1000 + i}`,
    name,
    jobFamilyCode: ["CL", "FSA", "DIT", "MKT", "HR"][i % 5],
    currentRole: `${["GM", "Director", "Lead", "Manager"][i % 4]} ${division}`,
    roleCode: `${1 + (i % 4)}.${1 + ((i + 1) % 3)}`,
    function: fn,
    subFunction: subFn,
    oumg: `OUMG-${(i % 8) + 1}`,
    workLevel,
    breadthOfExperience: 45 + (i % 45),
    customerExposure: 35 + (i % 50),
    scaleComplexity: 40 + (i % 55),
    internationalExperience: 20 + (i % 60),
    plManagement: i % 3 === 0,
    functionalSpan: 3 + (i % 8),
    crossSectorExperience: 15 + (i % 70),
    startup: i % 4 === 0,
    acceleratedGrowth: i % 5 === 0,
    turnaround: i % 6 === 0,
    mergerAcquisition: i % 7 === 0,
    futureReadinessIndex: 35 + (i % 60),
    perform: score(2.9, 11, i),
    transform: score(2.7, 13, i),
    ambidexPercentReadiness: 42 + (i % 57),
    leadingBusiness: score(2.5, 10, i),
    leadingPeople: score(2.8, 11, i),
    leadingSelf: score(3.0, 7, i),
    lsOperator: score(2.7, 9, i),
    lsTransformer: score(2.6, 8, i),
    leImplementor: score(2.9, 7, i),
    leExperiment: score(2.5, 9, i),
    lstAdministrator: score(2.7, 8, i),
    lstNetworker: score(2.8, 9, i),
    lpConductor: score(2.9, 6, i),
    lpCoach: score(2.7, 8, i),
    lseRegenerator: score(2.8, 9, i),
    lseExplorer: score(2.6, 8, i),
    careerJourneyOverview: text.journey,
    futureAspirations: text.aspirations,
    developmentNeeds: text.development,
    finalReflection: text.reflection,
    country: countries[i % countries.length],
    division,
    ambidexPercentile: 50 + (i % 40),
    situationalJudgment: score(2.6, 14, i),
  };
});

export const mockDb = {
  rows: talentRows,
  defaultVisibleColumnIds,
};
