export type ColumnType = "string" | "number" | "boolean";

export type TalentColumn = {
  id: string;
  label: string;
  type: ColumnType;
  defaultVisible: boolean;
  toggleable: boolean;
};

export const talentColumns: TalentColumn[] = [
  { id: "workdayId", label: "Workday ID", type: "string", defaultVisible: false, toggleable: true },
  { id: "name", label: "Name", type: "string", defaultVisible: true, toggleable: false },
  { id: "jobFamilyCode", label: "Job Family Code", type: "string", defaultVisible: true, toggleable: false },
  { id: "currentRole", label: "Current Role", type: "string", defaultVisible: true, toggleable: false },
  { id: "roleCode", label: "Role Code", type: "string", defaultVisible: true, toggleable: false },
  { id: "function", label: "Function", type: "string", defaultVisible: false, toggleable: true },
  { id: "subFunction", label: "Sub Function", type: "string", defaultVisible: false, toggleable: true },
  { id: "oumg", label: "OUMG", type: "string", defaultVisible: false, toggleable: true },
  { id: "workLevel", label: "Work Level", type: "string", defaultVisible: false, toggleable: true },
  { id: "breadthOfExperience", label: "Breadth of Experience", type: "number", defaultVisible: false, toggleable: true },
  { id: "customerExposure", label: "Customer Exposure", type: "number", defaultVisible: false, toggleable: true },
  { id: "scaleComplexity", label: "Scale & Complexity", type: "number", defaultVisible: false, toggleable: true },
  { id: "internationalExperience", label: "International Experience", type: "number", defaultVisible: false, toggleable: true },
  { id: "plManagement", label: "P&L Management", type: "boolean", defaultVisible: false, toggleable: true },
  { id: "functionalSpan", label: "Functional Span", type: "number", defaultVisible: false, toggleable: true },
  { id: "crossSectorExperience", label: "Cross Sector Experience", type: "number", defaultVisible: false, toggleable: true },
  { id: "startup", label: "Start Up", type: "boolean", defaultVisible: false, toggleable: true },
  { id: "acceleratedGrowth", label: "Accelerated Growth", type: "boolean", defaultVisible: false, toggleable: true },
  { id: "turnaround", label: "Turn-around", type: "boolean", defaultVisible: false, toggleable: true },
  { id: "mergerAcquisition", label: "Merger/Acquisition", type: "boolean", defaultVisible: false, toggleable: true },
  { id: "futureReadinessIndex", label: "Future Ready Index", type: "number", defaultVisible: true, toggleable: false },
  { id: "perform", label: "Perform", type: "number", defaultVisible: true, toggleable: false },
  { id: "transform", label: "Transform", type: "number", defaultVisible: true, toggleable: false },
  { id: "ambidexPercentReadiness", label: "Ambidex % Readiness", type: "number", defaultVisible: false, toggleable: true },
  { id: "leadingBusiness", label: "Leading Business", type: "number", defaultVisible: false, toggleable: true },
  { id: "leadingPeople", label: "Leading People", type: "number", defaultVisible: false, toggleable: true },
  { id: "leadingSelf", label: "Leading Self", type: "number", defaultVisible: false, toggleable: true },
  { id: "lsOperator", label: "LS Operator", type: "number", defaultVisible: false, toggleable: true },
  { id: "lsTransformer", label: "LS Transformer", type: "number", defaultVisible: false, toggleable: true },
  { id: "leImplementor", label: "LE Implementor", type: "number", defaultVisible: false, toggleable: true },
  { id: "leExperiment", label: "LE Experiment", type: "number", defaultVisible: false, toggleable: true },
  { id: "lstAdministrator", label: "LSt Administrator", type: "number", defaultVisible: false, toggleable: true },
  { id: "lstNetworker", label: "LST Networker", type: "number", defaultVisible: false, toggleable: true },
  { id: "lpConductor", label: "LP Conductor", type: "number", defaultVisible: false, toggleable: true },
  { id: "lpCoach", label: "LP Coach", type: "number", defaultVisible: false, toggleable: true },
  { id: "lseRegenerator", label: "LSe Regenerator", type: "number", defaultVisible: false, toggleable: true },
  { id: "lseExplorer", label: "LSe Explorer", type: "number", defaultVisible: false, toggleable: true },
  { id: "careerJourneyOverview", label: "Career Journey Overview", type: "string", defaultVisible: false, toggleable: true },
  { id: "futureAspirations", label: "Future Aspirations", type: "string", defaultVisible: false, toggleable: true },
  { id: "developmentNeeds", label: "Development Needs", type: "string", defaultVisible: false, toggleable: true },
  { id: "finalReflection", label: "Final Reflection", type: "string", defaultVisible: false, toggleable: true },
  { id: "country", label: "Country", type: "string", defaultVisible: false, toggleable: true },
  { id: "division", label: "Division", type: "string", defaultVisible: true, toggleable: false },
  { id: "ambidexPercentile", label: "Ambidex %ile", type: "number", defaultVisible: true, toggleable: false },
  { id: "situationalJudgment", label: "Situational Judgment Tes", type: "number", defaultVisible: true, toggleable: false },
];

export const lockedColumnIds = talentColumns
  .filter((column) => column.defaultVisible && !column.toggleable)
  .map((column) => column.id);

export const defaultVisibleColumnIds = talentColumns
  .filter((column) => column.defaultVisible)
  .map((column) => column.id);
