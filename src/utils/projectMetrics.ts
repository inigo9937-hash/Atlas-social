import { ProjectWorkspaceState, StaffMember } from '../types/project';

export const formatEuro = (value: number) =>
  new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);

export const calcStaffTotalCost = (member: StaffMember) => {
  const monthlyEmployerCost =
    member.grossMonthlySalary * (1 + member.employerSocialSecurityPct / 100);
  return monthlyEmployerCost * member.months;
};

export function computeWorkspaceMetrics(state: ProjectWorkspaceState) {
  const smartValidCount = Object.values(state.smartChecks).filter(Boolean).length;

  const totalStaffCost = state.staff.reduce((sum, m) => sum + calcStaffTotalCost(m), 0);
  const totalMaterialsCost = state.materials.reduce((sum, m) => sum + m.estimatedCost, 0);
  const directAidCost = state.materials
    .filter((m) => m.category === 'Ayuda directa')
    .reduce((sum, m) => sum + m.estimatedCost, 0);
  const nonAidMaterialsCost = totalMaterialsCost - directAidCost;
  const evaluationCost = state.evaluationCost ?? 0;
  const awarenessBudget = state.awarenessBudget ?? 0;
  const totalVolunteersCount = (state.volunteerRoles ?? []).reduce(
    (sum, r) => sum + r.volunteersCount,
    0
  );
  const totalPlannedVolunteerHours = (state.volunteerRoles ?? []).reduce(
    (sum, r) => sum + r.volunteersCount * r.hoursPerVolunteerYear,
    0
  );
  const totalInnovationCost = (state.innovationPilots ?? []).reduce(
    (sum, p) => sum + (p.status === 'Descartado' ? 0 : p.pilotCost),
    0
  );
  const validatedPilotsCount = (state.innovationPilots ?? []).filter(
    (p) => p.status === 'Validado'
  ).length;

  const directCosts =
    totalStaffCost +
    totalMaterialsCost +
    evaluationCost +
    awarenessBudget +
    totalInnovationCost;
  const indirectCosts = directCosts * (state.indirectRatePct / 100);
  const contingencyCosts = directCosts * (state.contingencyRatePct / 100);
  const grandTotalBudget = directCosts + indirectCosts + contingencyCosts;

  const totalActivitiesCost = state.activityItems.reduce(
    (sum, item) => sum + item.quantity * item.unitCost,
    0
  );

  const annualRecurringIncome = state.recurringDonorsTarget * state.averageMonthlyGift * 12;
  const corporateIncome = state.corporateSponsorsCount * 4500;
  const communityEventsIncome = state.marketingChannels.includes(
    'Mercadillo solidario, sorteo benéfico o evento cultural'
  )
    ? 3200
    : 800;
  const grossFundraising = annualRecurringIncome + corporateIncome + communityEventsIncome;
  const netFundraising = Math.max(0, grossFundraising - state.fundraisingBudget);

  return {
    smartValidCount,
    totalStaffCost,
    totalMaterialsCost,
    directAidCost,
    nonAidMaterialsCost,
    evaluationCost,
    awarenessBudget,
    totalVolunteersCount,
    totalPlannedVolunteerHours,
    totalInnovationCost,
    validatedPilotsCount,
    directCosts,
    indirectCosts,
    contingencyCosts,
    grandTotalBudget,
    totalActivitiesCost,
    annualRecurringIncome,
    corporateIncome,
    communityEventsIncome,
    grossFundraising,
    netFundraising,
  };
}
