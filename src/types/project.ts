export type PillarId =
  | 'sensibilizacion'
  | 'intervencion'
  | 'recursos'
  | 'marketing'
  | 'direccion'
  | 'innovacion';

export interface CurriculumModule {
  id: string;
  indexLabel: string;
  title: string;
  summary: string;
  keyPoints: {
    heading: string;
    detail: string;
  }[];
  operationalTip: string;
  isExpandedDepth?: boolean;
}

export interface PillarDefinition {
  id: PillarId;
  order: string;
  shortName: string;
  title: string;
  subtitle: string;
  accentHex: string;
  accentClass: string;
  accentBgSoft: string;
  accentBorderSoft: string;
  leadSummary: string;
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
  modules: CurriculumModule[];
}

export interface StaffMember {
  id: string;
  role: string;
  contractType: 'Convenio Intervención Social' | 'Convenio Oficinas y Despachos' | 'Autónomo / Colaboración';
  hoursPerWeek: number;
  grossMonthlySalary: number;
  employerSocialSecurityPct: number;
  months: number;
}

export interface MaterialResource {
  id: string;
  name: string;
  category: 'Instalación' | 'Equipamiento' | 'Fungible' | 'Ayuda directa';
  ownership: 'Propio' | 'Alquilado' | 'Cedido' | 'Adquirido';
  estimatedCost: number;
}

export interface ProblemTreeCase {
  id: string;
  title: string;
  directBeneficiaries: string;
  indirectBeneficiaries: string;
  physicalLocation: string;
  territorialScope: string;
  serviceGapMistake: string;
  centralProblem: string;
  causes: string[];
  effects: string[];
  generalObjective: string;
  smartObjective: string;
  emlLevels: {
    fin: string;
    proposito: string;
    componentes: string[];
    actividades: string[];
  };
  indicator: string;
  indicatorCCT: {
    cantidad: string;
    calidad: string;
    tiempo: string;
  };
  verificationMethod: string;
  baseline: string;
}

export interface GovernanceScenario {
  id: string;
  title: string;
  trigger: string;
  primaryLevel: 'Estratégico (Patronato / Junta)' | 'Programático (Dirección Técnica)' | 'Operativo (Coordinación)';
  secondaryLevel: string;
  earlyCorrectiveAction: string;
  qualityCheck: string;
  accountabilityOutput: string;
}

export interface ActivityLineItem {
  id: string;
  resultGroup: string;
  activity: string;
  unit: string;
  quantity: number;
  unitCost: number;
}

export interface ProjectWorkspaceState {
  projectName: string;
  selectedCaseId: string;
  customCentralProblem: string;
  customSmartObjective: string;
  smartChecks: {
    specific: boolean;
    measurable: boolean;
    achievable: boolean;
    relevant: boolean;
    timebound: boolean;
  };
  evaluatorType: 'mixta' | 'externa' | 'interna' | 'participativa';
  staff: StaffMember[];
  volunteerHoursTotal: number;
  materials: MaterialResource[];
  activityItems: ActivityLineItem[];
  evaluationCost: number;
  indirectRatePct: number;
  contingencyRatePct: number;
  fundingMix: {
    publicGrantPct: number;
    ownContributionPct: number;
    privateFundraisingPct: number;
    beneficiaryValuedPct: number;
  };
  filingChecks: Record<string, boolean>;
  marketingChannels: string[];
  visibilityChecks: Record<string, boolean>;
  fundraisingBudget: number;
  recurringDonorsTarget: number;
  averageMonthlyGift: number;
  corporateSponsorsCount: number;
  governanceChecklist: Record<string, boolean>;
  innovationType:
    | 'Metodológica / Servicio'
    | 'Digital / Tecnológica'
    | 'Organizativa / Gobernanza'
    | 'Alianzas / Financiación';
  innovationHypothesis: string;
  innovationReadiness: number;
  innovationPilots: InnovationPilotItem[];
  innovationChecklist: Record<string, boolean>;
  awarenessMessage: string;
  awarenessTargets: string[];
  awarenessSessionsCount: number;
  awarenessBudget: number;
  volunteerRoles: VolunteerRolePlan[];
  volunteerComplianceChecks: Record<string, boolean>;
}

export interface VolunteerRolePlan {
  id: string;
  role: string;
  volunteersCount: number;
  hoursPerVolunteerYear: number;
  initialTraining: string;
  insured: boolean;
}

export interface InnovationPilotItem {
  id: string;
  title: string;
  focus: string;
  validationMetric: string;
  pilotCost: number;
  status: 'En diseño' | 'En piloto' | 'Validado' | 'Descartado';
}

export type ProjectLifecycleStage = 'Elaboración' | 'Desarrollo' | 'Evaluación';

export interface InternalResourceKit {
  id: string;
  pillarId: PillarId;
  stage: ProjectLifecycleStage;
  title: string;
  description: string;
  formatLabel: string;
  fileExtension: 'md' | 'csv';
}

export interface ExternalResourceLink {
  id: string;
  pillarId: PillarId;
  stage: ProjectLifecycleStage;
  title: string;
  organization: string;
  description: string;
  url: string;
  domain: string;
}

