import {
  GOVERNANCE_CHECKLIST_ITEMS,
  GOVERNANCE_SCENARIOS,
  INNOVATION_CHECKLIST_ITEMS,
  PROBLEM_TREE_CASES,
  VOLUNTEER_COMPLIANCE_ITEMS,
} from '../data/socialProjectData';
import { ProjectWorkspaceState } from '../types/project';
import { calcStaffTotalCost, computeWorkspaceMetrics, formatEuro } from './projectMetrics';

const escapeCsvCell = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`;

export function buildInternalResourceContent(
  kitId: string,
  state: ProjectWorkspaceState
): { filename: string; mimeType: string; content: string } {
  const activeCase =
    PROBLEM_TREE_CASES.find((c) => c.id === state.selectedCaseId) ?? PROBLEM_TREE_CASES[0];
  const metrics = computeWorkspaceMetrics(state);
  const safeSlug =
    state.projectName
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '') || 'proyecto_social';

  switch (kitId) {
    case 'kit-int-diseno': {
      const smartPairs: [string, boolean][] = [
        ['Específico (S)', state.smartChecks.specific],
        ['Medible (M)', state.smartChecks.measurable],
        ['Alcanzable (A)', state.smartChecks.achievable],
        ['Relevante (R)', state.smartChecks.relevant],
        ['Temporal (T)', state.smartChecks.timebound],
      ];
      const content = [
        `# FICHA TÉCNICA DE INTERVENCIÓN — ${state.projectName}`,
        '',
        `## 1. Localización y Destinatarios (${activeCase.title})`,
        `- **Localización física:** ${activeCase.physicalLocation}`,
        `- **Ámbito territorial:** ${activeCase.territorialScope}`,
        `- **Destinatarios directos:** ${activeCase.directBeneficiaries}`,
        `- **Destinatarios indirectos:** ${activeCase.indirectBeneficiaries}`,
        '',
        '## 2. Árbol de Problemas (EML)',
        `- **Problema central formulado:** ${state.customCentralProblem}`,
        `- **Error evitado (falta de servicio):** ${activeCase.serviceGapMistake}`,
        '- **Causas raíz:**',
        ...activeCase.causes.map((c) => `  - ${c}`),
        '- **Efectos sobre el colectivo:**',
        ...activeCase.effects.map((e) => `  - ${e}`),
        '',
        '## 3. Jerarquía de Objetivos (EML) y Validación SMART',
        `- **Fin (Impacto superior):** ${activeCase.emlLevels.fin}`,
        `- **Propósito único (Objetivo general):** ${state.customSmartObjective}`,
        `- **Componentes / Resultados:** ${activeCase.emlLevels.componentes.join(' | ')}`,
        `- **Actividades principales:** ${activeCase.emlLevels.actividades.join(' | ')}`,
        '- **Checklist SMART actual:**',
        ...smartPairs.map(([label, ok]) => `  - [${ok ? 'x' : ' '}] ${label}`),
        '',
        '## 4. Indicador CCT, Línea de Base y Verificación',
        `- **Línea de base:** ${activeCase.baseline}`,
        `- **Indicador completo:** ${activeCase.indicator}`,
        `  - Cantidad: ${activeCase.indicatorCCT.cantidad}`,
        `  - Calidad: ${activeCase.indicatorCCT.calidad}`,
        `  - Tiempo: ${activeCase.indicatorCCT.tiempo}`,
        `- **Fuente de verificación:** ${activeCase.verificationMethod}`,
      ].join('\n');
      return {
        filename: `${safeSlug}_ficha_intervencion.md`,
        mimeType: 'text/markdown;charset=utf-8;',
        content,
      };
    }

    case 'kit-int-evaluacion': {
      const evaluatorMap: Record<ProjectWorkspaceState['evaluatorType'], string> = {
        interna: 'Evaluación Interna (equipo técnico)',
        externa: 'Evaluación Externa (independiente)',
        mixta: 'Evaluación Mixta (interna + contraste externo)',
        participativa: 'Evaluación Participativa (con destinatarios)',
      };
      const rows = [
        ['Proyecto', state.projectName],
        ['Modalidad evaluadora seleccionada', evaluatorMap[state.evaluatorType]],
        ['Presupuesto asignado a evaluación y línea de base', formatEuro(metrics.evaluationCost)],
        ['Línea de base inicial', activeCase.baseline],
        ['Propósito evaluado (SMART)', state.customSmartObjective],
        ['Indicador CCT — Cantidad', activeCase.indicatorCCT.cantidad],
        ['Indicador CCT — Calidad', activeCase.indicatorCCT.calidad],
        ['Indicador CCT — Tiempo', activeCase.indicatorCCT.tiempo],
        ['Fuente de verificación presupuestada', activeCase.verificationMethod],
        ['Criterios OCDE-DAC aplicables', 'Pertinencia, Coherencia, Eficacia, Eficiencia, Impacto, Sostenibilidad'],
      ];
      const csv =
        '\uFEFF' +
        ['Campo de Evaluación;Detalle Operativo', ...rows.map((r) => `${escapeCsvCell(r[0])};${escapeCsvCell(r[1])}`)].join(
          '\n'
        );
      return {
        filename: `${safeSlug}_matriz_evaluacion.csv`,
        mimeType: 'text/csv;charset=utf-8;',
        content: csv,
      };
    }

    case 'kit-rec-presupuesto': {
      const ownRatio = state.fundingMix.ownContributionPct / 100;
      const benRatio = state.fundingMix.beneficiaryValuedPct / 100;
      const actRatio = state.fundingMix.privateFundraisingPct / 100;
      const pubRatio = state.fundingMix.publicGrantPct / 100;

      const matrixRows = [
        { label: '1. Recursos humanos (salarios, SS, formación)', total: metrics.totalStaffCost },
        { label: '2. Recursos materiales y servicios', total: metrics.nonAidMaterialsCost },
        { label: '3. Recursos monetarios (ayudas directas/becas)', total: metrics.directAidCost },
        { label: '4. Seguimiento, evaluación y línea de base', total: metrics.evaluationCost },
        { label: '5. Sensibilización previa y acogida voluntariado', total: metrics.awarenessBudget },
        { label: '6. Pilotos e I+D+i social', total: metrics.totalInnovationCost },
        { label: `7. Gastos indirectos (${state.indirectRatePct.toFixed(1)} %)`, total: metrics.indirectCosts },
        { label: `8. Imprevistos y varios (${state.contingencyRatePct.toFixed(1)} %)`, total: metrics.contingencyCosts },
      ];

      const lines = [
        `PLANTILLA PRESUPUESTARIA - ${state.projectName}`,
        '',
        '1. PRESUPUESTO POR ACTIVIDADES (EVALUACION DE EFICIENCIA)',
        'Resultado;Actividad / Tarea;Unidad de medida;Cantidad;Coste Unitario (EUR);Coste Total (EUR)',
        ...state.activityItems.map(
          (item) =>
            `${escapeCsvCell(item.resultGroup)};${escapeCsvCell(item.activity)};${escapeCsvCell(item.unit)};${item.quantity};${item.unitCost};${item.quantity * item.unitCost}`
        ),
        `TOTAL POR ACTIVIDADES;;;;;${metrics.totalActivitiesCost}`,
        '',
        '2. MATRIZ DE DOBLE ENTRADA POR PARTIDAS Y COFINANCIADORES',
        'Partida de Gasto;Total Partida (EUR);Aportacion Propia (EUR);Beneficiarios / Especie (EUR);Actividades Propias (EUR);Subvencion Externa (EUR)',
        ...matrixRows.map(
          (row) =>
            `${escapeCsvCell(row.label)};${Math.round(row.total)};${Math.round(row.total * ownRatio)};${Math.round(row.total * benRatio)};${Math.round(row.total * actRatio)};${Math.round(row.total * pubRatio)}`
        ),
        `TOTAL GENERAL;${Math.round(metrics.grandTotalBudget)};${Math.round(metrics.grandTotalBudget * ownRatio)};${Math.round(metrics.grandTotalBudget * benRatio)};${Math.round(metrics.grandTotalBudget * actRatio)};${Math.round(metrics.grandTotalBudget * pubRatio)}`,
      ];
      return {
        filename: `${safeSlug}_presupuesto_integral.csv`,
        mimeType: 'text/csv;charset=utf-8;',
        content: '\uFEFF' + lines.join('\n'),
      };
    }

    case 'kit-rec-justificacion': {
      const filingLabels: Record<string, string> = {
        'fil-certificado': 'Certificado Electrónico de Representante (FNMT) y AutoFirma listos',
        'fil-art13': 'Declaración responsable Art. 13 LGS y certificados AEAT / TGSS al corriente',
        'fil-poderes': 'NIF, estatutos inscritos, poderes y certificado de titularidad bancaria',
        'fil-formulario': 'Memoria técnica adaptada al formulario oficial + dossier separado',
        'fil-anexos': 'Actas, cesiones de locales, cartas de apoyo y facturas pro forma',
        'fil-proforma': 'Anexo de valorización en especie y verificación indirectos ≤ 10 %',
        'fil-csv': 'Registro en Sede Electrónica dentro de plazo y descarga de CSV',
      };
      const content = [
        `# DOSSIER ECONÓMICO Y JUSTIFICACIÓN — ${state.projectName}`,
        '',
        '## 1. Resumen de Arquitectura Económica',
        `- **Coste laboral total (RR. HH. + SS):** ${formatEuro(metrics.totalStaffCost)}`,
        `- **Voluntariado complementario:** ${state.volunteerHoursTotal} h/año (valorizable en anexo, sin sustituir empleo)`,
        `- **Materiales, servicios y ayudas directas:** ${formatEuro(metrics.totalMaterialsCost)}`,
        `- **Evaluación y línea de base:** ${formatEuro(metrics.evaluationCost)}`,
        `- **Sensibilización previa:** ${formatEuro(metrics.awarenessBudget)}`,
        `- **Pilotos e I+D+i social:** ${formatEuro(metrics.totalInnovationCost)}`,
        `- **Gastos indirectos (${state.indirectRatePct.toFixed(1)} %):** ${formatEuro(metrics.indirectCosts)} (${state.indirectRatePct <= 10 ? 'DENTRO DEL LÍMITE ≤10 %' : 'REVISAR: EXCEDE 10 %'})`,
        `- **Imprevistos (${state.contingencyRatePct.toFixed(1)} %):** ${formatEuro(metrics.contingencyCosts)} (${state.contingencyRatePct <= 5 ? 'DENTRO DEL LÍMITE ≤5 %' : 'REVISAR: EXCEDE 5 %'})`,
        `- **PRESUPUESTO TOTAL:** ${formatEuro(metrics.grandTotalBudget)}`,
        '',
        '## 2. Plantilla Remunerada Desglosada',
        ...state.staff.map(
          (s) =>
            `- **${s.role}** (${s.contractType}, ${s.hoursPerWeek} h/sem, ${s.months} meses): ${formatEuro(calcStaffTotalCost(s))}`
        ),
        '',
        '## 3. Inventario de Recursos y Régimen de Tenencia',
        ...state.materials.map(
          (m) => `- **${m.name}** [${m.category} · ${m.ownership}]: ${formatEuro(m.estimatedCost)}`
        ),
        '',
        '## 4. Lista de Control Previa a Convocatoria (España / LGS)',
        ...Object.entries(filingLabels).map(
          ([key, label]) => `- [${state.filingChecks[key] ? 'x' : ' '}] ${label}`
        ),
      ].join('\n');
      return {
        filename: `${safeSlug}_dossier_economico_justificacion.md`,
        mimeType: 'text/markdown;charset=utf-8;',
        content,
      };
    }

    case 'kit-mkt-difusion': {
      const visLabels: Record<string, string> = {
        'vis-identidad': 'Logotipo, lema y mensaje institucional coherentes en soportes y web',
        'vis-etiqueta': 'Uso correcto de emblemas de financiadores públicos (0,7 %, Diputación, UE)',
        'vis-etica': 'Consentimiento informado para testimonios e imágenes sin revictimización',
        'vis-accesible': 'Lenguaje claro y materiales accesibles adaptados a destinatarios',
      };
      const content = [
        `# PLAN DE DIFUSIÓN Y VISIBILIDAD — ${state.projectName}`,
        '',
        '## 1. Tres Pilares de la Comunicación Social',
        `- **Contenido:** Resultados verificables y acceso claro al servicio para: ${activeCase.directBeneficiaries}`,
        `- **Público objetivo:** Personas destinatarias, red territorial (${activeCase.territorialScope}) y entidades colaboradoras.`,
        '- **Canales activos seleccionados:**',
        ...(state.marketingChannels.length > 0
          ? state.marketingChannels.map((ch) => `  - ${ch}`)
          : ['  - (Selecciona canales en el taller de Marketing Social)']),
        '',
        '## 2. Control de los 3 Criterios de Visibilidad',
        ...Object.entries(visLabels).map(
          ([key, label]) => `- [${state.visibilityChecks[key] ? 'x' : ' '}] ${label}`
        ),
      ].join('\n');
      return {
        filename: `${safeSlug}_plan_difusion_visibilidad.md`,
        mimeType: 'text/markdown;charset=utf-8;',
        content,
      };
    }

    case 'kit-mkt-captacion': {
      const content = [
        `# PLAN DE CAPTACIÓN Y RETORNO (FUNDRAISING) — ${state.projectName}`,
        '',
        '## 1. Proyección de Captación Privada y Propia',
        `- **Base de socios/donantes recurrentes:** ${state.recurringDonorsTarget} personas × ${formatEuro(state.averageMonthlyGift)}/mes = ${formatEuro(metrics.annualRecurringIncome)}/año`,
        `- **Patrocinios y alianzas empresariales:** ${state.corporateSponsorsCount} entidades = ${formatEuro(metrics.corporateIncome)}/año`,
        `- **Eventos comunitarios y actividades propias:** ${formatEuro(metrics.communityEventsIncome)}/año`,
        `- **Ingresos brutos estimados:** ${formatEuro(metrics.grossFundraising)}`,
        `- **Inversión en campaña y materiales:** ${formatEuro(state.fundraisingBudget)}`,
        `- **RETORNO NETO ESTIMADO:** ${formatEuro(metrics.netFundraising)}`,
        '',
        '## 2. Argumentario Fiscal para Donantes (Ley 49/2002)',
        '- **Personas físicas (IRPF):** Deducción reforzada en los primeros 250 € donados y tramo general/fidelización para el exceso.',
        '- **Empresas (Impuesto sobre Sociedades):** Deducción en cuota íntegra y convenios de colaboración empresarial en actividades de interés general.',
      ].join('\n');
      return {
        filename: `${safeSlug}_plan_captacion_roi.md`,
        mimeType: 'text/markdown;charset=utf-8;',
        content,
      };
    }

    case 'kit-dir-gobernanza': {
      const content = [
        `# ACTA DE REVISIÓN DIRECTIVA Y GOBERNANZA — ${state.projectName}`,
        '',
        '## 1. Niveles de Decisión Institucional',
        '- **Nivel Estratégico (Patronato / Junta):** Alineación con misión, código ético de fondos y sostenibilidad a largo plazo.',
        '- **Nivel Programático (Dirección Técnica):** Coherencia entre intervención, presupuesto y alianzas interinstitucionales.',
        '- **Nivel Operativo (Coordinación):** Seguimiento quincenal de hitos, reparto de cargas y cuidado del equipo.',
        '',
        '## 2. Auditoría de Gobernanza y Control Actual',
        ...GOVERNANCE_CHECKLIST_ITEMS.map(
          (item) =>
            `- [${state.governanceChecklist[item.id] ? 'x' : ' '}] **${item.area}:** ${item.label}`
        ),
        '',
        '## 3. Protocolos Ante Desviaciones Frecuentes',
        ...GOVERNANCE_SCENARIOS.map(
          (sc) =>
            `### ${sc.title}\n- **Detonante:** ${sc.trigger}\n- **Nivel responsable:** ${sc.primaryLevel}\n- **Acción correctiva temprana:** ${sc.earlyCorrectiveAction}\n- **Control de calidad:** ${sc.qualityCheck}`
        ),
      ].join('\n');
      return {
        filename: `${safeSlug}_acta_gobernanza.md`,
        mimeType: 'text/markdown;charset=utf-8;',
        content,
      };
    }

    case 'kit-sen-plan': {
      const content = [
        `# PLAN DE SENSIBILIZACIÓN PREVIA Y VOLUNTARIADO — ${state.projectName}`,
        '',
        '## 1. Campaña Comunitaria Previa a la Intervención',
        `- **Mensaje clave:** ${state.awarenessMessage}`,
        `- **Sesiones y acciones previstas:** ${state.awarenessSessionsCount}`,
        `- **Presupuesto asignado:** ${formatEuro(metrics.awarenessBudget)}`,
        '- **Espacios activados:**',
        ...state.awarenessTargets.map((t) => `  - ${t}`),
        '',
        '## 2. Captación y Acogida de Voluntariado',
        `- **Equipo previsto:** ${metrics.totalVolunteersCount} personas voluntarias · ${metrics.totalPlannedVolunteerHours} h/año`,
        ...(state.volunteerRoles ?? []).map(
          (r) =>
            `- **${r.role}:** ${r.volunteersCount} pers. × ${r.hoursPerVolunteerYear} h/año = ${r.volunteersCount * r.hoursPerVolunteerYear} h · Formación: ${r.initialTraining} (${r.insured ? 'Con seguro' : 'Pendiente seguro'})`
        ),
        '',
        '## 3. Control Normativo (Ley 45/2015 del Voluntariado)',
        ...VOLUNTEER_COMPLIANCE_ITEMS.map(
          (item) =>
            `- [${state.volunteerComplianceChecks?.[item.id] ? 'x' : ' '}] **${item.area}:** ${item.label}`
        ),
      ].join('\n');
      return {
        filename: `${safeSlug}_plan_sensibilizacion_voluntariado.md`,
        mimeType: 'text/markdown;charset=utf-8;',
        content,
      };
    }

    case 'kit-sen-cuadrante': {
      const header =
        'Rol Voluntario;Personas;Horas/persona/ano;Total Horas/ano;Formacion Inicial;Seguro Incluido';
      const rows = (state.volunteerRoles ?? []).map(
        (r) =>
          `${escapeCsvCell(r.role)};${r.volunteersCount};${r.hoursPerVolunteerYear};${r.volunteersCount * r.hoursPerVolunteerYear};${escapeCsvCell(r.initialTraining)};${r.insured ? 'Si' : 'No'}`
      );
      return {
        filename: `${safeSlug}_cuadrante_voluntariado.csv`,
        mimeType: 'text/csv;charset=utf-8;',
        content:
          '\uFEFF' +
          [
            header,
            ...rows,
            `TOTAL VOLUNTARIADO;${metrics.totalVolunteersCount};;${metrics.totalPlannedVolunteerHours};;`,
          ].join('\n'),
      };
    }

    case 'kit-inn-protocolo': {
      const readinessLabels = [
        '1. Exploración e investigación de brecha',
        '2. Prototipo de laboratorio / co-diseño',
        '3. Piloto controlado con grupo reducido',
        '4. Validado con evidencia comparada',
        '5. Listo para escalado y transferencia',
      ];
      const content = [
        `# PROTOCOLO DE I+D+i SOCIAL — ${state.projectName}`,
        '',
        `- **Ámbito de innovación (Manual de Oslo):** ${state.innovationType}`,
        `- **Nivel de madurez social:** ${readinessLabels[(state.innovationReadiness || 1) - 1] ?? readinessLabels[2]}`,
        `- **Presupuesto asignado a pilotos activos:** ${formatEuro(metrics.totalInnovationCost)}`,
        '',
        '## 1. Hipótesis Verificable',
        state.innovationHypothesis,
        '',
        '## 2. Cartera de Experimentos y Pilotos',
        ...(state.innovationPilots ?? []).map(
          (p) =>
            `- **${p.title}** [${p.status} · ${formatEuro(p.pilotCost)}]\n  - Foco: ${p.focus}\n  - Métrica de validación: ${p.validationMetric}`
        ),
        '',
        '## 3. Salvaguardas Éticas, RGPD y Transferencia',
        ...INNOVATION_CHECKLIST_ITEMS.map(
          (item) =>
            `- [${state.innovationChecklist?.[item.id] ? 'x' : ' '}] **${item.area}:** ${item.label}`
        ),
      ].join('\n');
      return {
        filename: `${safeSlug}_protocolo_idi.md`,
        mimeType: 'text/markdown;charset=utf-8;',
        content,
      };
    }

    case 'kit-inn-matriz': {
      const header =
        'Experimento / Piloto;Foco de intervencion;Metrica de validacion;Estado;Coste Piloto (EUR)';
      const rows = (state.innovationPilots ?? []).map(
        (p) =>
          `${escapeCsvCell(p.title)};${escapeCsvCell(p.focus)};${escapeCsvCell(p.validationMetric)};${escapeCsvCell(p.status)};${p.pilotCost}`
      );
      return {
        filename: `${safeSlug}_matriz_pilotos_idi.csv`,
        mimeType: 'text/csv;charset=utf-8;',
        content: '\uFEFF' + [header, ...rows, `TOTAL PILOTOS ACTIVOS;;;;${metrics.totalInnovationCost}`].join('\n'),
      };
    }

    case 'kit-dir-rendicion':
    default: {
      const content = [
        `# GUÍA DE DOBLE RENDICIÓN DE CUENTAS Y CIERRE — ${state.projectName}`,
        '',
        '## 1. Rendición ante Financiadores y Administración',
        `- **Presupuesto ejecutado de referencia:** ${formatEuro(metrics.grandTotalBudget)}`,
        `- **Indicador principal comprometido:** ${activeCase.indicator}`,
        `- **Fuente de verificación:** ${activeCase.verificationMethod}`,
        '- **Documentación obligatoria:** Memoria técnica de actuación + cuenta justificativa con justificantes y pago bancario.',
        '',
        '## 2. Devolución Comprensible a Destinatarios y Comunidad',
        `- **Colectivo destinatario:** ${activeCase.directBeneficiaries}`,
        '- **Formato recomendado:** Infografía o sesión abierta de devolución en lenguaje claro compartiendo logros, aprendizajes y próximos pasos.',
        '- **Plan de continuidad (60 días antes del cierre):** Derivación ordenada a recursos ordinarios del territorio y transferencia de materiales.',
      ].join('\n');
      return {
        filename: `${safeSlug}_rendicion_cuentas_cierre.md`,
        mimeType: 'text/markdown;charset=utf-8;',
        content,
      };
    }
  }
}

export function downloadInternalResource(kitId: string, state: ProjectWorkspaceState) {
  const { filename, mimeType, content } = buildInternalResourceContent(kitId, state);
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
