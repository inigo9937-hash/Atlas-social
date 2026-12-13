import { ExternalResourceLink, InternalResourceKit } from '../types/project';

export const INTERNAL_RESOURCE_KITS: InternalResourceKit[] = [
  // 01. Intervención
  {
    id: 'kit-int-diseno',
    pillarId: 'intervencion',
    stage: 'Elaboración',
    title: 'Ficha Técnica EML, Árbol de Problemas y SMART',
    description:
      'Documento editable generado con tu diagnóstico actual, causas, efectos, jerarquía EML y objetivo SMART validado.',
    formatLabel: 'Guía Markdown (.md)',
    fileExtension: 'md',
  },
  {
    id: 'kit-int-evaluacion',
    pillarId: 'intervencion',
    stage: 'Evaluación',
    title: 'Matriz de Indicadores CCT, Línea de Base y Verificación',
    description:
      'Hoja estructurada para Excel con modalidad evaluadora, criterios de calidad, fuentes de verificación y línea de base.',
    formatLabel: 'Plantilla Excel (.csv)',
    fileExtension: 'csv',
  },
  // 02. Recursos, RR. HH. y Finanzas
  {
    id: 'kit-rec-presupuesto',
    pillarId: 'recursos',
    stage: 'Elaboración',
    title: 'Presupuesto por Actividades y Matriz Doble Entrada',
    description:
      'Exportación viva de tus tareas por resultado, plantilla laboral con SS, materiales y cofinanciadores (reglas 10 % / 5 %).',
    formatLabel: 'Plantilla Excel (.csv)',
    fileExtension: 'csv',
  },
  {
    id: 'kit-rec-justificacion',
    pillarId: 'recursos',
    stage: 'Evaluación',
    title: 'Dossier de Justificación Económica y Control Normativo',
    description:
      'Guía práctica con tu resumen de gastos directos/indirectos, inventario de tenencia, pro formas y checklist Sede Electrónica.',
    formatLabel: 'Guía Markdown (.md)',
    fileExtension: 'md',
  },
  // 03. Marketing Social y Fundraising
  {
    id: 'kit-mkt-difusion',
    pillarId: 'marketing',
    stage: 'Desarrollo',
    title: 'Plan de Difusión y Auditoría de 3 Criterios de Visibilidad',
    description:
      'Documento operativo con tus canales activos, adecuación a destinatarios y control de imagen institucional y beneficiarios.',
    formatLabel: 'Guía Markdown (.md)',
    fileExtension: 'md',
  },
  {
    id: 'kit-mkt-captacion',
    pillarId: 'marketing',
    stage: 'Evaluación',
    title: 'Plan de Captación, Retorno (ROI) y Propuesta Mecenazgo',
    description:
      'Resumen financiero de socios recurrentes, patrocinadores y retorno neto listo para presentar a dirección o empresas.',
    formatLabel: 'Guía Markdown (.md)',
    fileExtension: 'md',
  },
  // 04. Área Directiva y Gobernanza
  {
    id: 'kit-dir-gobernanza',
    pillarId: 'direccion',
    stage: 'Desarrollo',
    title: 'Acta de Revisión Directiva, Niveles y Desviaciones',
    description:
      'Protocolo ejecutivo con reparto entre Patronato, Dirección Técnica y Coordinación, checklist de auditoría y acciones correctivas.',
    formatLabel: 'Acta Markdown (.md)',
    fileExtension: 'md',
  },
  {
    id: 'kit-dir-rendicion',
    pillarId: 'direccion',
    stage: 'Evaluación',
    title: 'Guía de Doble Rendición de Cuentas y Cierre Ordenado',
    description:
      'Modelo de memoria de impacto para financiadores y devolución comprensible a personas participantes y comunidad.',
    formatLabel: 'Guía Markdown (.md)',
    fileExtension: 'md',
  },
];

export const EXTERNAL_RESOURCE_LINKS: ExternalResourceLink[] = [
  // 01. Intervención
  {
    id: 'ext-cepal-eml',
    pillarId: 'intervencion',
    stage: 'Elaboración',
    title: 'Metodología del Marco Lógico (Manual N.º 42)',
    organization: 'CEPAL / ILPES — Naciones Unidas',
    description:
      'Manual de referencia en español para construir árbol de problemas, matriz de objetivos, indicadores y supuestos.',
    url: 'https://digitallibrary.un.org/record/557234',
    domain: 'digitallibrary.un.org',
  },
  {
    id: 'ext-pm4ngos-dpro',
    pillarId: 'intervencion',
    stage: 'Desarrollo',
    title: 'Guía Project DPro (PMD Pro en español)',
    organization: 'PM4NGOs',
    description:
      'Estándar abierto internacional adaptado al tercer sector para planificar y ejecutar proyectos sociales paso a paso.',
    url: 'https://pm4ngos.org/methodologies-guides/project-dpro/',
    domain: 'pm4ngos.org',
  },
  {
    id: 'ext-oecd-dac',
    pillarId: 'intervencion',
    stage: 'Evaluación',
    title: 'Criterios de Evaluación DAC (Pertinencia, Eficacia, Eficiencia, Impacto)',
    organization: 'OCDE — EvalNet',
    description:
      'Definiciones y principios metodológicos internacionales para evaluaciones ex ante, intermedias, finales y ex post.',
    url: 'https://www.oecd.org/dac/evaluation/daccriteriaforevaluatingdevelopmentassistance.htm',
    domain: 'oecd.org',
  },

  // 02. Recursos, RR. HH. y Finanzas
  {
    id: 'ext-bdns',
    pillarId: 'recursos',
    stage: 'Elaboración',
    title: 'BDNS / SNPSAP — Buscador Oficial de Subvenciones',
    organization: 'Ministerio de Hacienda',
    description:
      'Localizador oficial de convocatorias estatales, autonómicas, diputaciones y alertas personalizadas en España.',
    url: 'https://www.infosubvenciones.es/bdnstrans',
    domain: 'infosubvenciones.es',
  },
  {
    id: 'ext-convenio-social',
    pillarId: 'recursos',
    stage: 'Elaboración',
    title: 'III Convenio Colectivo Estatal de Acción e Intervención Social',
    organization: 'Boletín Oficial del Estado (BOE-A-2026-4641)',
    description:
      'Tablas salariales oficiales, categorías profesionales y jornada laboral para presupuestar plantilla sin errores.',
    url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-4641',
    domain: 'boe.es',
  },
  {
    id: 'ext-07-irpf',
    pillarId: 'recursos',
    stage: 'Desarrollo',
    title: 'Subvenciones 0,7 % IRPF (Tramo Estatal) y Plataforma SIGES',
    organization: 'Ministerio de Derechos Sociales, Consumo y Agenda 2030',
    description:
      'Bases reguladoras, convocatorias vigentes y acceso al sistema telemático SIGES para entidades del Tercer Sector.',
    url: 'https://www.dsca.gob.es/es/index.php/servicios/ayudas-becas-subvenciones-y-premios/subvenciones-07',
    domain: 'dsca.gob.es',
  },
  {
    id: 'ext-lgs-boe',
    pillarId: 'recursos',
    stage: 'Evaluación',
    title: 'Ley 38/2003, General de Subvenciones (Texto consolidado)',
    organization: 'Boletín Oficial del Estado (BOE-A-2003-20977)',
    description:
      'Régimen de gastos subvencionables, cuenta justificativa, requisitos del Art. 13 y control financiero.',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-20977',
    domain: 'boe.es',
  },
  {
    id: 'ext-aeat-certificados',
    pillarId: 'recursos',
    stage: 'Evaluación',
    title: 'Certificados Tributarios de Estar al Corriente',
    organization: 'Sede Electrónica Agencia Tributaria (AEAT)',
    description:
      'Trámite directo para obtener el certificado oficial con CSV exigido en toda solicitud y justificación de ayudas.',
    url: 'https://sede.agenciatributaria.gob.es',
    domain: 'sede.agenciatributaria.gob.es',
  },

  // 03. Marketing Social y Fundraising
  {
    id: 'ext-aefr',
    pillarId: 'marketing',
    stage: 'Elaboración',
    title: 'Guías, ABC del Fundraising y Códigos de Conducta',
    organization: 'Asociación Española de Fundraising (AEFr)',
    description:
      'Manuales gratuitos para elaborar tu primer plan de captación, ética en campañas F2F y estudios de perfil del donante.',
    url: 'https://www.aefundraising.org',
    domain: 'aefundraising.org',
  },
  {
    id: 'ext-google-nonprofits',
    pillarId: 'marketing',
    stage: 'Desarrollo',
    title: 'Google para Organizaciones sin Ánimo de Lucro y Ad Grants',
    organization: 'Google for Nonprofits España',
    description:
      'Workspace gratuito y ayudas publicitarias en buscador para ampliar visibilidad y captación de apoyo social.',
    url: 'https://www.google.com/nonprofits/',
    domain: 'google.com',
  },
  {
    id: 'ext-ley-mecenazgo',
    pillarId: 'marketing',
    stage: 'Evaluación',
    title: 'Ley 49/2002 de Incentivos Fiscales al Mecenazgo',
    organization: 'Boletín Oficial del Estado (BOE-A-2002-25039)',
    description:
      'Marco legal en España para comunicar desgravaciones en IRPF e Impuesto de Sociedades a socios y empresas colaboradoras.',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2002-25039',
    domain: 'boe.es',
  },

  // 04. Área Directiva y Gobernanza
  {
    id: 'ext-fundacion-lealtad',
    pillarId: 'direccion',
    stage: 'Desarrollo',
    title: '9 Principios de Transparencia y Buenas Prácticas de ONG',
    organization: 'Fundación Lealtad',
    description:
      'Estándar práctico de gobernanza para órganos de gobierno, control de fondos, voluntariado y comunicación veraz.',
    url: 'https://www.fundacionlealtad.org',
    domain: 'fundacionlealtad.org',
  },
  {
    id: 'ext-fse-uafse',
    pillarId: 'direccion',
    stage: 'Desarrollo',
    title: 'Unidad Administradora del Fondo Social Europeo Plus (FSE+)',
    organization: 'Ministerio de Trabajo y Economía Social',
    description:
      'Directrices de elegibilidad, trazabilidad documental y seguimiento estratégico para programas cofinanciados por la UE.',
    url: 'https://www.mites.gob.es/UAFSE/',
    domain: 'mites.gob.es',
  },
  {
    id: 'ext-ley-transparencia',
    pillarId: 'direccion',
    stage: 'Evaluación',
    title: 'Ley 19/2013 de Transparencia, Acceso a la Información y Buen Gobierno',
    organization: 'Boletín Oficial del Estado (BOE-A-2013-12887)',
    description:
      'Obligaciones de publicidad activa y rendición de cuentas aplicables a entidades perceptoras de subvenciones públicas.',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2013-12887',
    domain: 'boe.es',
  },
];
