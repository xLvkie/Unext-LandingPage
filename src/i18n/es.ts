import type { Translations } from "./types";

export const es: Translations = {
  meta: {
    title: "UNEXT — Conecta tu talento con las mejores oportunidades",
    description:
      "Red interuniversitaria de empleabilidad certificada. Conectamos el talento universitario con prácticas y empleos reales respaldados por su institución.",
  },
  brand: {
    name: "UNEXT",
    subtitle: "By Nextworks",
    backToTopAria: "UNEXT, volver al inicio de la página",
  },
  languageSwitcher: {
    groupAria: "Selector de idioma",
    switchToEs: "Cambiar idioma a español",
    switchToEn: "Cambiar idioma a inglés",
    tooltipEs: "Ver contenido en Español",
    tooltipEn: "Switch language to English",
  },
  nav: {
    vision: "Visión",
    benefits: "Beneficios",
    roles: "Cómo Funciona",
    testimonials: "Testimonios",
    login: "Iniciar sesión",
    register: "Comenzar ahora",
    openMenuAria: "Abrir menú de navegación",
    closeMenuAria: "Cerrar menú de navegación",
  },
  hero: {
    badge: "Red Interuniversitaria de Empleabilidad Certificada",
    titleStart: "Conectamos el talento universitario con ",
    titleHighlight: "oportunidades reales y validadas",
    subtitle:
      "La plataforma en común donde las universidades acreditan tus conocimientos académicos reales para que postules a empleos y prácticas sin intermediarios ni información inflada.",
    primaryCta: "Comenzar ahora",
    secondaryCta: "Descubrir cómo funciona",
    aiCardTitle: "Algoritmo de Matching Semántico IA",
    aiCardSubtitle:
      "Evalúa compatibilidad real entre vacantes y cursos acreditados",
    aiCardStatus: "100% Verificado",
    metrics: [
      { value: "SSO", label: "Acceso institucional certificado" },
      { value: "3 Roles", label: "Postulantes, empresas y campus" },
      { value: "0 Spam", label: "Postulación única y trazable" },
    ],
  },
  vision: {
    eyebrow: "Nuestra Razón de Ser",
    title: "Visión del Producto",
    headline:
      "El primer ecosistema interuniversitario que garantiza la veracidad del talento joven.",
    paragraphOne:
      "A diferencia de portales abiertos donde cualquiera puede declarar habilidades sin respaldo, en UNEXT integramos a las instituciones de educación superior como garantes oficiales de cada perfil.",
    paragraphTwo:
      "Aspiramos a que cada estudiante consiga prácticas y empleos acordes a sus competencias reales, ofreciendo a los reclutadores certezas técnicas transparentes desde el primer contacto.",
    pillars: [
      {
        id: "institutional",
        title: "Respaldo Institucional",
        description:
          "Las facultades avalan notas, ciclos en curso, asignaturas aprobadas y méritos académicos.",
      },
      {
        id: "centralized",
        title: "Bolsa Centralizada",
        description:
          "Múltiples universidades conectadas en una sola red abierta a organizaciones de primer nivel.",
      },
      {
        id: "transparent",
        title: "Postulación Transparente",
        description:
          "Control de postulación única para eliminar candidaturas duplicadas y procesos opacos.",
      },
    ],
    goalsEyebrow: "Objetivos Estratégicos",
    goalsTitle: "Nuestras Metas para el Talento Universitario",
    goals: [
      {
        id: "network",
        title: "Red Interuniversitaria Única",
        description:
          "Unificar facultades e institutos bajo una infraestructura común, superando bolsas de trabajo aisladas y fragmentadas.",
      },
      {
        id: "zeroFake",
        title: "Cero Habilidades Falsas",
        description:
          "Erradicar los perfiles autodeclarados sin sustento: cada competencia técnica cuenta con el respaldo del plan de estudios aprobado.",
      },
      {
        id: "aiPlacement",
        title: "Inserción Ágil con IA",
        description:
          "Conectar a los estudiantes con convocatorias afines a su ciclo y especialidad mediante análisis semántico y comunicación directa.",
      },
    ],
  },
  features: {
    eyebrow: "Ventajas Competitivas",
    title: "¿Por qué elegir UNEXT?",
    subtitle:
      "Diseñado para generar confianza verificable en cada etapa del vínculo entre academia y empresa.",
    items: [
      {
        id: "verified",
        title: "Información Fidedigna",
        description:
          "Fin a los CVs con experiencia inflada gracias al sello de verificación oficial de cada universidad.",
      },
      {
        id: "sharedBoard",
        title: "Bolsa Compartida",
        description:
          "Accede a convocatorias y talento de múltiples universidades aliadas desde un único portal centralizado.",
      },
      {
        id: "aiMatching",
        title: "Matching con IA",
        description:
          "Compatibilidad semántica automática entre los requisitos de la vacante y el progreso académico acreditado.",
      },
      {
        id: "singleApply",
        title: "Postulación Única",
        description:
          "Flujos claros, sin spam ni postulaciones fantasma, tanto para postulantes como para equipos de selección.",
      },
    ],
  },
  roles: {
    eyebrow: "Paso a Paso",
    title: "¿Cómo funciona UNEXT?",
    subtitle:
      "Un flujo diseñado a medida para los tres protagonistas de la empleabilidad universitaria.",
    profiles: [
      {
        id: "applicants",
        accent: "blue",
        badge: "Talento Certificado",
        title: "Para Postulantes",
        audience: "Estudiantes universitarios y recién egresados",
        summary:
          "Convierte tu historial académico acreditado en tu mejor carta de presentación.",
        steps: [
          {
            number: "01",
            title: "Inicia Sesión Institucional",
            description:
              "Ingresa con tu correo universitario oficial (@universidad.edu) vía SSO para validar tu pertenencia académica al instante.",
          },
          {
            number: "02",
            title: "Genera tu CV Acreditado",
            description:
              "Tus materias aprobadas, ciclo actual y méritos de tercio o quinto superior quedan respaldados directamente por tu institución.",
          },
          {
            number: "03",
            title: "Postula en 1 Clic",
            description:
              "Filtra por ciclo y modalidad, revisa tu porcentaje de afinidad IA y conversa directo con reclutadores por chat.",
          },
        ],
        ctaLabel: "Crear cuenta de postulante",
        ctaHref: "register",
      },
      {
        id: "companies",
        accent: "sky",
        badge: "Selección Confiable",
        title: "Para Empresas",
        audience: "Reclutadores y organizaciones buscando talento junior",
        summary:
          "Encuentra candidatos con competencias comprobadas en menos tiempo y sin ruido.",
        steps: [
          {
            number: "01",
            title: "Registro de Empresa",
            description:
              "Autentica la cuenta corporativa de tu organización para captar talento en todas las universidades aliadas en simultáneo.",
          },
          {
            number: "02",
            title: "Publica Vacantes Paramétricas",
            description:
              "Define requisitos precisos como ciclo mínimo, carreras afines y modalidad para prefiltrar automáticamente postulantes aptos.",
          },
          {
            number: "03",
            title: "Evalúa con Certeza",
            description:
              "Revisa perfiles con sellos universitarios, analiza el puntaje semántico con IA y coordina entrevistas desde la plataforma.",
          },
        ],
        ctaLabel: "Registrar empresa",
        ctaHref: "register",
      },
      {
        id: "institutions",
        accent: "emerald",
        badge: "Gobierno Académico",
        title: "Para Instituciones",
        audience: "Oficinas de empleabilidad y direcciones de carrera",
        summary:
          "Acredita competencias, gestiona convenios y mide la inserción laboral en tiempo real.",
        steps: [
          {
            number: "01",
            title: "Panel de Supervisión",
            description:
              "Centraliza en una consola dedicada la demanda laboral externa y los requerimientos de prácticas de tu comunidad estudiantil.",
          },
          {
            number: "02",
            title: "Convalida Conocimientos",
            description:
              "Valida en un clic asignaturas aprobadas, méritos académicos y horas reglamentarias en el perfil oficial de cada alumno.",
          },
          {
            number: "03",
            title: "Supervisa Convenios",
            description:
              "Formaliza acuerdos marco con empresas y monitorea métricas de inserción y colocación de egresados en tiempo real.",
          },
        ],
        ctaLabel: "Acceder a consola institucional",
        ctaHref: "login",
      },
    ],
  },
  testimonials: {
    eyebrow: "Impacto en el Ecosistema",
    title: "Voces de quienes impulsan la red",
    subtitle:
      "Experiencias diseñadas alrededor de los desafíos reales de estudiantes, equipos de talento y universidades.",
    items: [
      {
        id: "student",
        quote:
          "Postular sabiendo que mis cursos de ingeniería y mi tercio superior ya están validados por mi facultad me dio visibilidad inmediata frente a empresas que antes ni respondían.",
        author: "Camila Mendoza",
        role: "Estudiante de 8.º ciclo · Ingeniería de Sistemas",
        organization: "Postulante verificada en UNEXT",
        badge: "Postulante",
      },
      {
        id: "recruiter",
        quote:
          "Dejamos de filtrar decenas de currículums inflados. Con las vacantes paramétricas y el sello académico reducimos a la mitad el tiempo para cerrar prácticas preprofesionales.",
        author: "Rodrigo Paredes",
        role: "Líder de Adquisición de Talento",
        organization: "Empresa aliada · Sector Tecnología",
        badge: "Empresa",
      },
      {
        id: "institution",
        quote:
          "Por primera vez tenemos trazabilidad real sobre qué competencias demandan las empresas y cómo se colocan nuestros estudiantes, sin hojas de cálculo dispersas.",
        author: "Dra. Valeria Navarro",
        role: "Dirección de Empleabilidad y Convenios",
        organization: "Institución de Educación Superior",
        badge: "Institución",
      },
    ],
  },
  cta: {
    badge: "Sé parte del cambio",
    title: "¿Listo para transformar la empleabilidad universitaria?",
    subtitle:
      "Tanto si buscas tus próximas prácticas, reclutas talento junior verificado o respaldas la inserción laboral de tus estudiantes, UNEXT es tu punto de encuentro.",
    primaryCta: "Unirse a UNEXT ahora",
    secondaryCta: "Ya tengo cuenta · Iniciar sesión",
    ssoNote:
      "Acceso seguro mediante autenticación institucional y corporativa SSO",
  },
  footer: {
    description:
      "Plataforma de intermediación y bolsa de trabajo interuniversitaria con acreditación de competencias en origen.",
    platformTitle: "Plataforma",
    platformLinks: {
      vision: "Visión y Metas",
      benefits: "Beneficios",
      roles: "Cómo Funciona",
      testimonials: "Testimonios",
    },
    portalsTitle: "Accesos Directos",
    portalLinks: {
      students: "Portal de Estudiantes",
      companies: "Portal de Empresas",
      institutions: "Consola Universitaria",
      register: "Crear Cuenta",
    },
    securityTitle: "Respaldo y Confianza",
    securityDescription:
      "Desarrollado bajo estándares académicos de integridad, trazabilidad y confidencialidad de datos.",
    securityBadge: "Ecosistema Nextworks",
    copyright: "UNEXT · Nextworks. Todos los derechos reservados.",
    backToTop: "Volver arriba",
    accessApp: "Ir a UNEXT App",
  },
};
