import {
  GovernanceScenario,
  PillarDefinition,
  ProblemTreeCase,
  ProjectWorkspaceState,
} from '../types/project';

export const PILLARS: PillarDefinition[] = [
  {
    id: 'intervencion',
    order: '01',
    shortName: 'Intervención',
    title: 'Área de Intervención: Diagnóstico, Diseño y Evaluación',
    subtitle: 'El núcleo técnico que da sentido al proyecto y transforma realidades concretas',
    accentHex: '#14532D',
    accentClass: 'text-[#14532D]',
    accentBgSoft: 'bg-[#14532D]/8',
    accentBorderSoft: 'border-[#14532D]/25',
    leadSummary:
      'Un proyecto social es la unidad mínima de asignación de recursos que, mediante un conjunto integrado de procesos y actividades en un tiempo y espacio acotados, busca transformar una realidad concreta disminuyendo un déficit o resolviendo un problema. Su área de intervención se organiza en un ciclo secuencial y retroalimentado de cuatro fases.',
    image: {
      src: '/src/assets/images/pillar_intervention_1797138806652.jpg',
      alt: 'Equipo técnico y participantes comunitarios mapeando necesidades alrededor de una mesa de trabajo',
      caption: 'Fig. 1 — Mapeo participativo de causas, actores y necesidades en fase de diagnóstico comunitario.',
    },
    modules: [
      {
        id: 'int-fase1-diagnostico',
        indexLabel: '1.1',
        title: 'Fase 1 · Identificación y diagnóstico',
        summary:
          'Comprensión rigurosa de qué sucede, a quién y por qué antes de proponer actividades, apoyándose en datos estadísticos, entrevistas y observación directa.',
        keyPoints: [
          {
            heading: 'Árbol de problemas (EML)',
            detail:
              'Sitúa el problema central en el tronco, sus causas abajo y sus efectos arriba. Error crítico a evitar: confundir el problema social con la falta de un servicio (ej. decir "poca oferta laboral" en lugar de "alto desempleo juvenil").',
          },
          {
            heading: 'Involucrados y destinatarios',
            detail:
              'Mapea aliados y opositores y cuantifica destinatarios directos e indirectos con variables precisas (edad, género, ubicación, vulnerabilidad), evitando etiquetas vagas como "los más desfavorecidos".',
          },
          {
            heading: 'Línea de base y estrategia óptima',
            detail:
              'Cuantifica las variables iniciales para poder comparar avances al cierre y selecciona la alternativa más viable técnica, económica, ambiental y socialmente.',
          },
        ],
        operationalTip:
          'Si tu diagnóstico empieza diciendo "falta un centro de día", reescríbelo desde la necesidad humana: "aislamiento y pérdida de autonomía de 85 personas mayores que viven solas".',
      },
      {
        id: 'int-fase2-diseno',
        indexLabel: '1.2',
        title: 'Fase 2 · Diseño y planificación operativa',
        summary:
          'Traducción de la estrategia elegida en un plan ejecutable con enfoque metodológico, responsables, territorio y calendario.',
        keyPoints: [
          {
            heading: 'Enfoque metodológico',
            detail:
              'Justifica cómo se interviene (metodología participativa, enfoque comunitario, género y diversidad, derechos humanos o atención centrada en la persona) favoreciendo la apropiación de las personas beneficiarias.',
          },
          {
            heading: 'Localización física vs. ámbito territorial',
            detail:
              'Desglosa actividades y tareas (qué, cómo, quién, cuándo) distinguiendo el lugar exacto de ejecución (localización física) del área geográfica de alcance (ámbito territorial).',
          },
          {
            heading: 'Calendario realista',
            detail:
              'Ordena actividades con fechas de inicio y fin diferenciando tareas sucesivas (dependientes) y simultáneas.',
          },
        ],
        operationalTip:
          'La participación activa de las personas destinatarias ya en el diseño evita el abandono temprano y multiplica la sostenibilidad al finalizar la financiación.',
      },
      {
        id: 'int-fase3-4-evaluacion',
        indexLabel: '1.3',
        title: 'Fases 3 y 4 · Evaluación, criterios, indicadores y verificación',
        summary:
          'Formulación y evaluación son dos caras de una misma moneda: mejora el proyecto (improvement), genera aprendizajes (enlightenment) y rinde cuentas (accountability).',
        keyPoints: [
          {
            heading: 'Momentos y quién evalúa',
            detail:
              'Ex ante (viabilidad), simultánea/intermedia (distinta del monitoreo diario), final y ex post (impacto sostenido). Puede ser externa, interna, mixta o participativa.',
          },
          {
            heading: 'Criterios y triangulación',
            detail:
              'Valora pertinencia, eficacia, eficiencia, impacto, viabilidad, cobertura, visibilidad, participación y género mediante triangulación cuantitativa, cualitativa y participativa.',
          },
          {
            heading: 'Indicadores CCT, proxy y verificación',
            detail:
              'Diferencia indicadores de realización, resultado, impacto y derivados (eficacia/eficiencia), así como directos, intermedios o proxy. Si falta fuente de verificación, presupuesta crearla.',
          },
        ],
        operationalTip:
          'Usa el menor número posible de indicadores independientes por nivel y nunca mezcles indicadores de actividad con los de propósito.',
      },
      {
        id: 'int-objetivos-eml',
        indexLabel: '1.4',
        title: 'Definición de objetivos: Clásico vs. Marco Lógico (EML)',
        summary:
          'Los objetivos expresan logros alcanzados —no tareas— y ordenan la lógica vertical desde las actividades hasta el fin último.',
        keyPoints: [
          {
            heading: 'Niveles Clásico vs. EML',
            detail:
              'El enfoque clásico distingue Objetivo general, específicos y operativos. El EML ordena 4 niveles: Actividades → Componentes/Resultados → Propósito único → Fin (impacto al que se contribuye).',
          },
          {
            heading: 'Logros frente a tareas + SMART',
            detail:
              'Distinto es "construir un aula" (actividad) que "aula construida" (resultado) o "abandono reducido en 15 %" (propósito). Aplica S-Específico, M-Medible, A-Alcanzable, R-Relevante y T-Temporal.',
          },
          {
            heading: 'Errores frecuentes a evitar',
            detail:
              'Evita metas vagas ("reducir la marginalidad"), mezclar resultados y actividades en un solo enunciado o inventar actividades primero para deducir objetivos después.',
          },
        ],
        operationalTip:
          'En el Enfoque del Marco Lógico cada proyecto debe tener un único Propósito; si hay varios propósitos independientes, estás formulando un programa con varios proyectos.',
        isExpandedDepth: true,
      },
    ],
  },
  {
    id: 'recursos',
    order: '02',
    shortName: 'Finanzas y RR. HH.',
    title: 'Gestión de Recursos, Plantilla y Presupuesto',
    subtitle: 'Sostenibilidad operativa, cálculo laboral real y arquitectura financiera sin sobresaltos',
    accentHex: '#78350F',
    accentClass: 'text-[#78350F]',
    accentBgSoft: 'bg-[#78350F]/8',
    accentBorderSoft: 'border-[#78350F]/25',
    leadSummary:
      'Un presupuesto equilibrado traduce la intervención en recursos reales sin empezar nunca por la cifra de la subvención externa. Organízalo por actividades y en matriz de doble entrada, respeta los topes públicos (10 % indirectos, 5 % imprevistos) y prepárate para la justificación normativa en España.',
    modules: [
      {
        id: 'rec-plantilla',
        indexLabel: '2.1',
        title: 'Recursos humanos: salarios, seguros, capacitación y cuidado',
        summary:
          'Planificación del coste laboral completo del equipo contratado y encaje ético del voluntariado, integrando dietas, formación y prevención del desgaste.',
        keyPoints: [
          {
            heading: 'Coste salarial completo (convenio + SS)',
            detail:
              'Calcula horas semanales, retribución bruta según convenio de intervención social, cuota patronal a la Seguridad Social (~30–33 %), dietas, seguros y capacitación.',
          },
          {
            heading: 'Voluntariado y formación continua',
            detail:
              'Presupuesta los seguros y la formación del voluntariado en tareas complementarias acotadas, sin sustituir nunca puestos profesionales estructurales.',
          },
          {
            heading: 'Prevención del desgaste (burnout)',
            detail:
              'Incluye tiempos reales de coordinación, supervisión técnica y rotación de casos complejos para evitar bajas y rotación temprana del equipo.',
          },
        ],
        operationalTip:
          'El fallo laboral más frecuente es presupuestar únicamente salarios brutos olvidando Seguridad Social, pagas extras, seguros de voluntariado y formación.',
      },
      {
        id: 'rec-estructura',
        indexLabel: '2.2',
        title: 'Doble estructura presupuestaria y seis partidas de gasto',
        summary:
          'Combina el presupuesto por actividades (eficiencia por resultado) con la matriz por partidas y cofinanciadores, respaldada por facturas pro forma.',
        keyPoints: [
          {
            heading: 'Por actividades vs. doble entrada',
            detail:
              'Por actividades detalla unidad, cantidad y coste unitario (horas, m²) para medir eficiencia; la matriz cruza partidas (filas) con fuentes propias y externas (columnas).',
          },
          {
            heading: 'Materiales, servicios y ayudas directas',
            detail:
              'Inventario propio, alquilado, cedido o adquirido (equipamiento, suministros, viajes) más recursos monetarios (becas o ayudas directas) y costes de evaluación/línea base.',
          },
          {
            heading: 'Indirectos (≤10 %), imprevistos (~5 %) y pro forma',
            detail:
              'Los gastos indirectos de gestión suelen toparse en ~10 % y los imprevistos en ~5 %. Respalda todos los importes a precios reales con facturas pro forma.',
          },
        ],
        operationalTip:
          'Si medir un indicador exige encuestas o construir una línea de base específica, incluye ese coste de evaluación en el presupuesto desde el primer borrador.',
      },
      {
        id: 'rec-ingresos',
        indexLabel: '2.3',
        title: 'Fuentes de ingreso, valorización y errores frecuentes',
        summary:
          'Cuatro vías de financiación equilibrada empezando siempre por la capacidad propia y local antes de calcular la ayuda externa solicitada.',
        keyPoints: [
          {
            heading: 'Las 4 vías de ingresos',
            detail:
              '1) Aportación propia; 2) Aportes de beneficiarios (cuotas o especie/mano de obra valorizada a precio de mercado en anexo); 3) Actividades propias; 4) Subvenciones y donaciones.',
          },
          {
            heading: 'Error: empezar por la subvención',
            detail:
              'Nunca fijes primero cuánto pedir fuera para cuadrar después el resto: calcula primero qué recursos propios, municipales o comunitarios existen realmente.',
          },
          {
            heading: 'Sostenibilidad tras el cierre',
            detail:
              'Prevén desde el diseño cómo cubrir gastos de mantenimiento cuando termine la ayuda externa mediante ingresos propios o compromisos de entidades locales.',
          },
        ],
        operationalTip:
          'Las contribuciones en especie o mano de obra voluntaria deben valorizarse a precios reales de mercado y justificarse documentalmente en un anexo específico.',
      },
      {
        id: 'rec-espana',
        indexLabel: '2.4',
        title: 'Convocatorias en España: requisitos técnicos, jurídicos (LGS) y Sede Electrónica',
        summary:
          'Cómo concurrir al 0,7 % del IRPF, Diputaciones y Consejos Comarcales cumpliendo tanto la formulación técnica como la tramitación telemática obligatoria.',
        keyPoints: [
          {
            heading: 'Requisitos documentales y técnicos',
            detail:
              'Adaptar el proyecto al formulario oficial, adjuntar dossier institucional separado, acreditar condiciones previas (actas, cesiones, cartas de apoyo), aplicar EML/SMART, respaldar con facturas pro forma y respetar el tope del 10 % en indirectos.',
          },
          {
            heading: 'Requisitos jurídicos (Art. 13 LGS) y fiscales',
            detail:
              'Estar inscrita en el registro correspondiente (≥3 años en 0,7 % estatal, 1–3 años autonómico), NIF, estatutos, poderes de representación, titularidad bancaria y Declaración Responsable de estar al corriente con AEAT, TGSS y sin reintegros pendientes.',
          },
          {
            heading: 'Tramitación en Sede Electrónica (BOP / BDNS)',
            detail:
              'Localizar el plazo (15–30 días hábiles) en BDNS o BOP, acceder con Certificado Electrónico de Representante de Persona Jurídica (nunca DNI personal), firmar con Autofirma y descargar el resguardo oficial con CSV.',
          },
        ],
        operationalTip:
          'El fallo eliminatorio más común en Diputaciones y Comarcas es firmar la instancia electrónica con el certificado personal del presidente en lugar del Certificado de Representante de la entidad.',
        isExpandedDepth: true,
      },
    ],
  },
  {
    id: 'marketing',
    order: '03',
    shortName: 'Marketing y Captación',
    title: 'Marketing Social, Difusión y Fundraising',
    subtitle: 'Visibilidad ética, movilización comunitaria y diversificación financiera sostenible',
    accentHex: '#9A3412',
    accentClass: 'text-[#9A3412]',
    accentBgSoft: 'bg-[#9A3412]/8',
    accentBorderSoft: 'border-[#9A3412]/25',
    leadSummary:
      'En el ámbito social la comunicación no busca vender un producto, sino acercar la iniciativa a quienes la necesitan, fortalecer la fiabilidad institucional, difundir aprendizajes con transparencia y sostener el proyecto con apoyo comunitario y captación de fondos.',
    modules: [
      {
        id: 'mkt-promocion',
        indexLabel: '3.1',
        title: 'Promoción y difusión desde la fase de diseño',
        summary:
          'Planificación temprana para dar a conocer el proyecto tanto a personas destinatarias como a públicos amplios, usando el propio documento del proyecto como carta de presentación ante patrocinadores.',
        keyPoints: [
          {
            heading: 'Contenido del mensaje',
            detail:
              'Define qué información concreta se transmite en cada etapa: qué derecho u oportunidad ofrece el proyecto, requisitos de acceso, horarios y logros alcanzados.',
          },
          {
            heading: 'Público objetivo segmentado',
            detail:
              'Distingue mensajes para personas usuarias, comunidad vecinal, entidades afines y sociedad en general, adaptando el tono sin caer en paternalismos.',
          },
          {
            heading: 'Instrumentos y canales adaptados',
            detail:
              'Folletos en lectura fácil, apariciones en medios locales y el propio documento técnico del proyecto como argumento sólido para captar financiación.',
          },
        ],
        operationalTip:
          'Si las personas destinatarias no comprenden el cartel en cinco segundos o el canal exige trámites digitales que excluyen al colectivo, la difusión está fallando.',
      },
      {
        id: 'mkt-visibilidad',
        indexLabel: '3.2',
        title: 'Visibilidad institucional y posicionamiento sectorial',
        summary:
          'Construcción de la percepción pública sobre el proyecto, la organización y su rol social, reforzando la fiabilidad y relevancia de sus actuaciones.',
        keyPoints: [
          {
            heading: 'Difusión dual: proyecto y entidad',
            detail:
              'Evalúa si las acciones informativas visibilizan tanto la iniciativa concreta como la trayectoria, misión y solvencia de la entidad promotora.',
          },
          {
            heading: 'Adecuación de canales a beneficiarios',
            detail:
              'Comprueba periódicamente si los puntos de información (centros cívicos, farmacias, institutos, redes) coinciden con los espacios reales del colectivo.',
          },
          {
            heading: 'Referente en el sector de intervención',
            detail:
              'Posiciona a la organización como voz experta y fiable ante administraciones, medios, tejido asociativo y población general.',
          },
        ],
        operationalTip:
          'Audita tu visibilidad al ecuador del proyecto con tres preguntas: ¿nos conocen?, ¿llegan nuestros canales a las personas destinatarias? y ¿nos perciben como referentes?',
      },
      {
        id: 'mkt-resultados',
        indexLabel: '3.3',
        title: 'Plan de difusión de resultados, microcontenidos y formatos creativos',
        summary:
          'Doble función al compartir la evaluación: rendir cuentas ante participantes y financiadores, y maximizar el impacto para que otras entidades repliquen buenas prácticas.',
        keyPoints: [
          {
            heading: 'Seminarios, prensa y publicación web',
            detail:
              'Mesas redondas con organizaciones afines, notas de prensa en medios locales y publicación abierta del informe completo en la web para evitar suspicacias.',
          },
          {
            heading: 'Microcontenidos digitales y testimoniales',
            detail:
              'Destilación de hallazgos clave para redes sociales, blog y vídeos donde las propias personas beneficiarias exponen los logros con consentimiento informado.',
          },
          {
            heading: 'Formatos creativos y circulación selectiva',
            detail:
              'Adapta el soporte (informe breve, vídeo o incluso teatro comunitario) y decide a quién se remite cada pieza según su utilidad para tomar decisiones.',
          },
        ],
        operationalTip:
          'No reserves toda la comunicación para la memoria final: documenta tres microhistorias verificadas y un resumen ejecutivo visual antes del cierre.',
      },
      {
        id: 'mkt-fundraising',
        indexLabel: '3.4',
        title: 'Captación de fondos (Fundraising), branding y sostenibilidad',
        summary:
          'Combinación de acciones comunitarias tradicionales de captación con estrategias avanzadas de marketing digital, gestión de marca y donantes recurrentes.',
        keyPoints: [
          {
            heading: 'Acciones propias y colectas comunitarias',
            detail:
              'Eventos solidarios, fiestas vecinales, sorteos o loterías, venta de productos, colectas y aportaciones de particulares vinculadas a metas transparentes.',
          },
          {
            heading: 'Socios recurrentes y campañas digitales',
            detail:
              'Fidelización de cuotas periódicas y páginas de donación por hitos tangibles ("180 € financian un bono completo") que sostienen gastos no subvencionados.',
          },
          {
            heading: 'Gestión de marca (Branding) y alianzas RSC',
            detail:
              'Identidad coherente y ética que atrae convenios con empresas locales evitando que un único financiador supere el 40–50 % del presupuesto.',
          },
        ],
        operationalTip:
          'Fidelizar a quien ya colabora es hasta cinco veces más eficiente que captar un donante nuevo: devuelve resultados claros antes de lanzar la siguiente campaña.',
        isExpandedDepth: true,
      },
    ],
  },
  {
    id: 'direccion',
    order: '04',
    shortName: 'Dirección y Gobernanza',
    title: 'Área Directiva, Coordinación y Gobernanza',
    subtitle: 'Toma de decisiones en incertidumbre, control de calidad y rendición de cuentas',
    accentHex: '#1E3A8A',
    accentClass: 'text-[#1E3A8A]',
    accentBgSoft: 'bg-[#1E3A8A]/8',
    accentBorderSoft: 'border-[#1E3A8A]/25',
    leadSummary:
      'El área directiva articula cada proyecto con la estrategia general de la organización, delimita quién toma las decisiones en tres niveles y garantiza que la ejecución se mantenga alineada con los objetivos, el presupuesto, los supuestos externos y la rendición de cuentas.',
    image: {
      src: '/src/assets/images/pillar_governance_1797138806613.jpg',
      alt: 'Equipo directivo de una entidad social revisando organigramas e informes de impacto anual',
      caption: 'Fig. 2 — Coordinación vertical y horizontal entre dirección ejecutiva, gerencia técnica y seguimiento.',
    },
    modules: [
      {
        id: 'dir-niveles',
        indexLabel: '4.1',
        title: 'Gobernanza multinivel y marco institucional',
        summary:
          'Coordinación vertical y horizontal entre tres niveles de decisión y ajuste realista del proyecto a la capacidad administrativa de la entidad anfitriona.',
        keyPoints: [
          {
            heading: 'Nivel Estratégico (y normativo)',
            detail:
              'Corresponde a la alta dirección o patronato: fija la identidad, las prioridades institucionales, los planes estratégicos de largo plazo y la sostenibilidad global.',
          },
          {
            heading: 'Nivel Programático (táctico / bisagra)',
            detail:
              'Conecta la cúspide institucional con el trabajo diario asegurando que los programas sectoriales o territoriales sigan las directrices estratégicas.',
          },
          {
            heading: 'Nivel Operativo y Marco Institucional',
            detail:
              'Ejecuta proyectos acotados precisando naturaleza jurídica, unidad responsable, coordinación y reuniones. Regla de oro: el proyecto se ajusta a la capacidad real de la entidad, y no al revés.',
          },
        ],
        operationalTip:
          'Antes de presentar un proyecto ambicioso, verifica si la estructura administrativa, contable y técnica de la entidad anfitriona puede sostenerlo sin colapsar.',
      },
      {
        id: 'dir-gerencia',
        indexLabel: '4.2',
        title: 'Funciones de la Gerencia: control proactivo y gestión de riesgos',
        summary:
          'Liderazgo para conducir procesos complejos e inciertos conectando la operación cotidiana con los productos del proyecto y los supuestos del entorno.',
        keyPoints: [
          {
            heading: 'Productos, entorno y contratación',
            detail:
              'Responde por actividades y componentes entregados, establece controles rigurosos sobre consultores, proveedores y co-ejecutores, y actúa ante condiciones adversas.',
          },
          {
            heading: 'Control físico-financiero y medidas correctivas',
            detail:
              'Monitorea avance físico, plazos, costes y calidad de forma proactiva para reprogramar actividades, renegociar contratos o relevar la gerencia ante fallos graves.',
          },
          {
            heading: 'Vigilancia de supuestos e incidencia',
            detail:
              'Supervisa factores externos críticos para activar planes de contingencia, realizar cabildeo o ajustar el diseño cuando cambia el contexto.',
          },
        ],
        operationalTip:
          'Un sistema de monitoreo temprano convierte a la dirección en proactiva: corregir una desviación en el mes 4 cuesta una fracción que lamentar el incumplimiento al cierre.',
      },
      {
        id: 'dir-actores',
        indexLabel: '4.3',
        title: 'Coordinación con actores clave y gobernanza participativa',
        summary:
          'Gestión de relaciones externas según posición, fuerza e intensidad, evitando la participación meramente simbólica de la comunidad.',
        keyPoints: [
          {
            heading: 'Mapeo de stakeholders y conflictos',
            detail:
              'Analiza administraciones, financiadores, entidades afines, proveedores y comunidad según su apoyo u oposición, fuerza e intensidad para anticipar bloqueos.',
          },
          {
            heading: 'Protocolo de coordinación externa',
            detail:
              'Define explícitamente con qué agentes se coordinará la entidad, para qué fin concreto, mediante qué mecanismo (mesas, comisiones) y con qué periodicidad.',
          },
          {
            heading: 'Participación real frente al "escaparate"',
            detail:
              'Integra a las personas destinatarias en el diseño, ejecución y seguimiento para equilibrar el poder y garantizar la apropiación y sostenibilidad tras el cierre.',
          },
        ],
        operationalTip:
          'Si las personas beneficiarias solo aparecen en la foto de inauguración o en una encuesta final, no hay gobernanza participativa: incorpóralas a la comisión de seguimiento.',
      },
      {
        id: 'dir-accountability',
        indexLabel: '4.4',
        title: 'Transparencia, rendición de cuentas y decisiones con evidencia',
        summary:
          'Integración del seguimiento en la cultura decisoria para responder por recursos y resultados con plena confianza entre gerencia y evaluación.',
        keyPoints: [
          {
            heading: 'Rendición de cuentas (Accountability)',
            detail:
              'Responder por el desempeño y uso de fondos ante financiadores, autoridades, participantes y opinión pública, evitando suspicacias mediante apertura informativa.',
          },
          {
            heading: 'Decisiones basadas en evidencias',
            detail:
              'Usa los hallazgos de seguimiento y evaluación para decidir racionalmente si aprobar, continuar, modificar o replicar un proyecto.',
          },
          {
            heading: 'Confianza entre gerencia y seguimiento',
            detail:
              'La entidad necesita mecanismos capaces de asimilar recomendaciones críticas sin actitudes defensivas entre quien ejecuta y quien evalúa.',
          },
        ],
        operationalTip:
          'Cuando el equipo de evaluación y la gerencia confían mutuamente, los fallos tempranos se documentan como oportunidades de ajuste y no como amenazas.',
        isExpandedDepth: true,
      },
    ],
  },
];

export const PROBLEM_TREE_CASES: ProblemTreeCase[] = [
  {
    id: 'empleo-juvenil',
    title: 'Inserción sociolaboral juvenil',
    directBeneficiaries: '60 jóvenes (32 mujeres, 28 hombres) de 18 a 25 años en desempleo > 6 meses sin titulación media',
    indirectBeneficiaries: '140 familiares directos y 18 pymes colaboradoras del distrito',
    physicalLocation: 'Centro Socioeducativo Barrio Sur, C/ Olivar 14 (2 aulas y 2 despachos)',
    territorialScope: 'Distrito Sur urbano (4 barrios limítrofes, 42.000 habitantes)',
    serviceGapMistake: 'Poca oferta de talleres de empleo para jóvenes',
    centralProblem:
      'Alta tasa de desempleo y precariedad laboral entre jóvenes sin titulación media en el distrito sur',
    causes: [
      'Desajuste entre formación escolar recibida y demanda digital/técnica local',
      'Ausencia de redes de contacto profesional y desconocimiento de canales de búsqueda',
      'Desmotivación acumulada y barreras de conciliación o transporte',
    ],
    effects: [
      'Aumento del riesgo de exclusión residencial y dependencia económica familiar',
      'Pérdida de confianza institucional y aislamiento social en el barrio',
      'Economía sumergida y rotación en empleos sin protección social',
    ],
    generalObjective:
      'Contribuir a la autonomía económica y la inclusión sociolaboral sostenible de la juventud vulnerable del distrito sur.',
    smartObjective:
      'Lograr que al menos 36 de los 60 jóvenes participantes (60 %) accedan a un contrato laboral de mínimo 6 meses o retornen a formación reglada en un plazo de 12 meses.',
    emlLevels: {
      fin: 'Autonomía económica y cohesión social juvenil incrementadas en el distrito sur.',
      proposito: 'Empleabilidad e inserción laboral efectiva logradas para 60 jóvenes vulnerables del distrito sur.',
      componentes: [
        'Itinerarios personalizados de orientación completados',
        'Competencias digitales y técnicas acreditadas en aula',
        'Red de 18 pymes locales con vacantes concertadas',
      ],
      actividades: [
        'Realizar diagnóstico competencial y tutorías individuales semanales',
        'Impartir talleres prácticos de capacitación técnica y búsqueda activa',
        'Visitar empresas locales para firmar convenios de prácticas y contratación',
      ],
    },
    indicator: '% de participantes con contrato >= 6 meses o matrícula reglada al mes 12',
    indicatorCCT: {
      cantidad: 'Al menos 36 de 60 jóvenes (60 %)',
      calidad: 'Contrato >= 6 meses con alta en Seguridad Social o matrícula reglada',
      tiempo: 'Al cierre del mes 12 desde el inicio del proyecto',
    },
    verificationMethod: 'Copia anonimizada de contratos, vida laboral y matrículas formativas',
    baseline: 'Tasa inicial de empleo formal en el grupo participante al inicio: 8 % (5 de 60)',
  },
  {
    id: 'soledad-mayores',
    title: 'Soledad no deseada en personas mayores',
    directBeneficiaries: '85 personas mayores de 70 años (68 % mujeres) que viven solas con pensión no contributiva o mínima',
    indirectBeneficiaries: '210 familiares cuidadores, 2 centros de salud y 14 comercios de proximidad',
    physicalLocation: 'Local comunitario Plaza Mayor nº 6 y domicilios participantes',
    territorialScope: 'Zona Centro-Este municipal (radio peatonal de 1,5 km)',
    serviceGapMistake: 'Falta de un servicio municipal de acompañamiento para mayores',
    centralProblem:
      'Incremento del aislamiento relacional y deterioro funcional en personas mayores que viven solas',
    causes: [
      'Pérdida de red de apoyo vecinal y brecha digital en gestiones cotidianas',
      'Barreras arquitectónicas en edificios antiguos sin ascensor ni espacios cercanos',
      'Detección tardía desde atención primaria y servicios sociales saturados',
    ],
    effects: [
      'Mayor incidencia de síntomas depresivos, sedentarismo y fragilidad física',
      'Sobrecarga de urgencias médicas y pérdida de autonomía domiciliaria prematura',
      'Desconexión de recursos culturales y derechos sociales básicos',
    ],
    generalObjective:
      'Mejorar el bienestar emocional, la autonomía en el hogar y la vinculación comunitaria de las personas mayores en situación de soledad no deseada.',
    smartObjective:
      'Reducir en al menos un 30 % la puntuación en la escala de soledad percibida (UCLA) en 65 de las 85 personas participantes tras 9 meses de acompañamiento comunitario.',
    emlLevels: {
      fin: 'Envejecimiento activo, salud emocional y permanencia digna en el hogar fortalecidas en el municipio.',
      proposito: 'Sentimiento de soledad reducido y red vecinal cotidiana consolidada en 85 personas mayores.',
      componentes: [
        'Red de voluntariado vecinal formado y emparejado',
        'Grupos semanales de encuentro intergeneracional activos',
        'Circuito de detección temprana con centros de salud y farmacias',
      ],
      actividades: [
        'Aplicar escala UCLA inicial y diseñar plan de acompañamiento domiciliario',
        'Dinamizar paseos saludables y talleres de gestiones digitales',
        'Coordinar derivaciones mensuales con atención primaria y trabajo social',
      ],
    },
    indicator: 'Nº y % de participantes que reducen >= 30 % su puntuación en escala UCLA al mes 9',
    indicatorCCT: {
      cantidad: '65 de 85 personas participantes (76 %)',
      calidad: 'Reducción >= 30 % validada en escala estandarizada UCLA',
      tiempo: 'Tras 9 meses de intervención continua',
    },
    verificationMethod: 'Cuestionario UCLA aplicado en línea de base (mes 1) y cierre (mes 9) + registro de actividades',
    baseline: '78 % de participantes presenta nivel moderado-alto de soledad al ingreso',
  },
  {
    id: 'brecha-escolar',
    title: 'Prevención del abandono escolar (San Blas)',
    directBeneficiaries: '70 jóvenes de entre 14 y 18 años en riesgo de abandono escolar temprano en el barrio de San Blas',
    indirectBeneficiaries: '65 familias tutoras y 3 institutos públicos de Educación Secundaria',
    physicalLocation: 'Aulas de estudio del Centro Juvenil San Blas y bibliotecas de los 3 IES',
    territorialScope: 'Barrio de San Blas (distrito este urbano)',
    serviceGapMistake: 'Falta de clases particulares gratuitas en horario de tarde',
    centralProblem:
      'Elevado abandono escolar temprano y desvinculación educativa en jóvenes de 14 a 18 años del barrio de San Blas',
    causes: [
      'Carencia de espacio tranquilo, dispositivos y acompañamiento adulto de tareas en el hogar',
      'Desmotivación en la transición educativa y acumulación de suspensos instrumentales',
      'Descoordinación entre tutorías de instituto, familias y recursos socioeducativos del barrio',
    ],
    effects: [
      'Abandono prematuro sin titulación básica ni acceso a formación profesional',
      'Conflictividad intrafamiliar y pérdida de expectativas de proyecto vital',
      'Mayor vulnerabilidad al desempleo juvenil y exclusión social futura',
    ],
    generalObjective:
      'Garantizar la permanencia en el sistema educativo y la igualdad de oportunidades de la juventud del barrio de San Blas.',
    smartObjective:
      'Reducir en un 15 % el abandono escolar en jóvenes de entre 14 y 18 años del barrio de San Blas, mediante tutorías semanales y acompañamiento socioeducativo, antes de junio de 2026.',
    emlLevels: {
      fin: 'Transición educativa exitosa e igualdad de oportunidades juveniles consolidadas en San Blas.',
      proposito: 'Abandono escolar temprano reducido en un 15 % entre jóvenes de 14 a 18 años de San Blas.',
      componentes: [
        'Tutorías socioeducativas semanales en funcionamiento estable',
        'Planes individuales de apoyo escolar y mediación familiar activos',
        'Mesa de coordinación trimestral entre IES y equipo técnico operativa',
      ],
      actividades: [
        'Impartir tutorías semanales en grupos reducidos y aula de estudio asistida',
        'Realizar seguimiento quincenal de asistencia con familias y jefaturas de estudio',
        'Desarrollar talleres de orientación vocacional y hábitos de estudio',
      ],
    },
    indicator: '% de reducción del abandono escolar respecto a la cohorte base de los 3 IES al cierre del curso',
    indicatorCCT: {
      cantidad: 'Reducción de al menos el 15 % de la tasa de abandono escolar',
      calidad: 'Matriculación activa y asistencia regular >= 85 % certificada por el IES',
      tiempo: 'Antes de junio de 2026 (cierre del curso escolar)',
    },
    verificationMethod: 'Actas oficiales de evaluación y asistencia de los 3 IES + registro semanal de tutorías',
    baseline: 'Tasa histórica de abandono en la cohorte derivada en los 3 IES de San Blas: 28 %',
  },
];

export const GOVERNANCE_SCENARIOS: GovernanceScenario[] = [
  {
    id: 'desviacion-derivaciones',
    title: 'Desviación del 30 % en cobertura al mes 4',
    trigger:
      'Solo han ingresado 42 de las 60 personas previstas porque los centros públicos derivadores están saturados.',
    primaryLevel: 'Programático (Dirección Técnica)',
    secondaryLevel: 'Coordinación operativa y alianzas locales',
    earlyCorrectiveAction:
      'Activar captación directa en asociaciones vecinales y farmacias/comercios, y celebrar mesa bilateral con servicios sociales en menos de 10 días.',
    qualityCheck:
      'Verificar que el perfil de nuevos ingresos mantiene los criterios técnicos sin relajar la idoneidad por rellenar cupo.',
    accountabilityOutput:
      'Acta de medida correctiva e informe de progreso al financiador justificando la ampliación de canales de entrada.',
  },
  {
    id: 'desgaste-equipo',
    title: 'Sobrecarga y riesgo de burnout en equipo técnico',
    trigger:
      'Dos profesionales reportan agotamiento por casos de alta complejidad emocional y acumulación de tareas administrativas.',
    primaryLevel: 'Operativo (Coordinación)',
    secondaryLevel: 'Programático (Dirección Técnica / RR. HH.)',
    earlyCorrectiveAction:
      'Redistribuir cargas administrativas hacia perfil de apoyo, activar supervisión externa mensual y ajustar agendas de atención directa.',
    qualityCheck:
      'Evaluación confidencial de clima laboral y cumplimiento efectivo del horario de descanso sin horas extras encubiertas.',
    accountabilityOutput:
      'Protocolo interno de cuidado de equipos incorporado al plan anual de prevención y memoria de gestión de personas.',
  },
  {
    id: 'recorte-subvencion',
    title: 'Concesión parcial del 80 % de la subvención solicitada',
    trigger:
      'La administración aprueba el proyecto pero recorta un 20 % la dotación respecto al presupuesto presentado.',
    primaryLevel: 'Estratégico (Patronato / Junta)',
    secondaryLevel: 'Programático (Dirección y Finanzas)',
    earlyCorrectiveAction:
      'Reformular presupuesto y metas proporcionalmente (o aportar cofinanciación mediante reservas/campaña propia) antes de aceptar formalmente la resolución.',
    qualityCheck:
      'Confirmar que el recorte no reduce la calidad mínima de atención por participante ni precariza salarios de convenio.',
    accountabilityOutput:
      'Acuerdo motivado de reformulación aprobado por Junta/Patronato y presentado dentro del plazo legal de alegaciones.',
  },
  {
    id: 'cambio-estrategico',
    title: 'Oportunidad de alianza con empresa financiadora controvertida',
    trigger:
      'Una corporación ofrece patrocinar el 35 % del presupuesto anual a cambio de visibilidad preferente en eventos.',
    primaryLevel: 'Estratégico (Patronato / Junta)',
    secondaryLevel: 'Dirección Técnica y Comunicación',
    earlyCorrectiveAction:
      'Aplicar el código ético de aceptación de fondos del Patronato antes de negociar contraprestaciones de marca.',
    qualityCheck:
      'Evaluar coherencia reputacional, independencia técnica del proyecto y no injerencia en la selección de participantes.',
    accountabilityOutput:
      'Resolución ética documentada, convenio público de colaboración y límite explícito de representación institucional.',
  },
];

export const GOVERNANCE_CHECKLIST_ITEMS = [
  {
    id: 'chk-organigrama',
    area: 'Estructura',
    label: 'Organigrama claro sin duplicidad de mandos entre proyectos y estructura',
  },
  {
    id: 'chk-supervision',
    area: 'RR. HH. y Cuidado',
    label: 'Espacios mensuales de supervisión técnica y prevención del desgaste profesional',
  },
  {
    id: 'chk-desviaciones',
    area: 'Control',
    label: 'Revisión quincenal de hitos y presupuesto para activar acciones correctivas tempranas',
  },
  {
    id: 'chk-doble-rendicion',
    area: 'Accountability',
    label: 'Doble rendición de cuentas: memoria económica oficial y devolución comprensible a participantes',
  },
  {
    id: 'chk-etica-datos',
    area: 'Calidad y Ética',
    label: 'Consentimiento informado de testimonios, RGPD y canal seguro de quejas y sugerencias',
  },
  {
    id: 'chk-cierre',
    area: 'Sostenibilidad',
    label: 'Plan de continuidad o derivación ordenada 60 días antes de finalizar el proyecto',
  },
];

export const INITIAL_WORKSPACE_STATE: ProjectWorkspaceState = {
  projectName: 'Impulso Barrio Sur — Inserción Juvenil',
  selectedCaseId: 'empleo-juvenil',
  customCentralProblem:
    'Alta tasa de desempleo y precariedad laboral entre jóvenes sin titulación media en el distrito sur',
  customSmartObjective:
    'Lograr que al menos 36 de los 60 jóvenes participantes (60 %) accedan a un contrato laboral de mínimo 6 meses o retornen a formación reglada en un plazo de 12 meses.',
  smartChecks: {
    specific: true,
    measurable: true,
    achievable: true,
    relevant: true,
    timebound: true,
  },
  evaluatorType: 'mixta',
  staff: [
    {
      id: 'st-1',
      role: 'Coordinación Técnica y Orientación Laboral',
      contractType: 'Convenio Intervención Social',
      hoursPerWeek: 38.5,
      grossMonthlySalary: 2150,
      employerSocialSecurityPct: 31.5,
      months: 12,
    },
    {
      id: 'st-2',
      role: 'Técnico/a de Prospección Empresarial',
      contractType: 'Convenio Intervención Social',
      hoursPerWeek: 25,
      grossMonthlySalary: 1420,
      employerSocialSecurityPct: 31.5,
      months: 12,
    },
    {
      id: 'st-3',
      role: 'Apoyo Administrativo y Justificación',
      contractType: 'Convenio Oficinas y Despachos',
      hoursPerWeek: 10,
      grossMonthlySalary: 560,
      employerSocialSecurityPct: 31.5,
      months: 12,
    },
  ],
  volunteerHoursTotal: 420,
  materials: [
    {
      id: 'mat-1',
      name: 'Aula de formación y 2 despachos de atención',
      category: 'Instalación',
      ownership: 'Cedido',
      estimatedCost: 0,
    },
    {
      id: 'mat-2',
      name: 'Alquiler sala multimedia para talleres grupales',
      category: 'Instalación',
      ownership: 'Alquilado',
      estimatedCost: 3600,
    },
    {
      id: 'mat-3',
      name: '10 portátiles reacondicionados (amortización proyecto)',
      category: 'Equipamiento',
      ownership: 'Adquirido',
      estimatedCost: 2400,
    },
    {
      id: 'mat-4',
      name: 'Material didáctico, impresión y fungibles de taller',
      category: 'Fungible',
      ownership: 'Adquirido',
      estimatedCost: 1450,
    },
    {
      id: 'mat-5',
      name: 'Bonos de transporte y tasas de acreditación profesional',
      category: 'Ayuda directa',
      ownership: 'Adquirido',
      estimatedCost: 4200,
    },
  ],
  activityItems: [
    {
      id: 'act-1',
      resultGroup: 'R1 · Diagnóstico y línea de base',
      activity: 'Encuestas iniciales y entrevistas de diagnóstico',
      unit: 'Horas técnicas',
      quantity: 45,
      unitCost: 24,
    },
    {
      id: 'act-2',
      resultGroup: 'R2 · Atención directa e itinerarios',
      activity: 'Tutorías individuales semanales y seguimiento',
      unit: 'Horas orientación',
      quantity: 480,
      unitCost: 26,
    },
    {
      id: 'act-3',
      resultGroup: 'R2 · Atención directa e itinerarios',
      activity: 'Alquiler de sala multimedia para talleres',
      unit: 'Meses / m²',
      quantity: 12,
      unitCost: 300,
    },
    {
      id: 'act-4',
      resultGroup: 'R2 · Atención directa e itinerarios',
      activity: 'Bonos de transporte y tasas de acreditación',
      unit: 'Bonos participante',
      quantity: 60,
      unitCost: 70,
    },
    {
      id: 'act-5',
      resultGroup: 'R3 · Evaluación y cierre',
      activity: 'Evaluación final, verificación e informe',
      unit: 'Informe completo',
      quantity: 1,
      unitCost: 950,
    },
  ],
  evaluationCost: 950,
  indirectRatePct: 9.5,
  contingencyRatePct: 4.5,
  fundingMix: {
    publicGrantPct: 62,
    ownContributionPct: 12,
    privateFundraisingPct: 18,
    beneficiaryValuedPct: 8,
  },
  filingChecks: {
    'fil-certificado': true,
    'fil-art13': true,
    'fil-formulario': true,
    'fil-proforma': true,
  },
  marketingChannels: [
    'Folletos en lectura fácil y cartelería de barrio',
    'Alianza con institutos y servicios sociales derivadores',
    'Campaña digital segmentada y microcontenidos en redes',
    'Vídeos testimoniales con consentimiento informado',
    'Seminario de cierre con pymes y administración',
  ],
  visibilityChecks: {
    'vis-difusion': true,
    'vis-canales': true,
    'vis-referente': false,
  },
  fundraisingBudget: 1800,
  recurringDonorsTarget: 85,
  averageMonthlyGift: 15,
  corporateSponsorsCount: 3,
  governanceChecklist: {
    'chk-organigrama': true,
    'chk-supervision': true,
    'chk-desviaciones': true,
    'chk-doble-rendicion': false,
    'chk-etica-datos': true,
    'chk-cierre': false,
  },
};
