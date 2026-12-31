import type { PortfolioContent } from "../types";

export const portfolio = {
  cover: {
    name: "Lucía Castrillo Sánchez",
    title: "Estudiante de Ingeniería de Tecnologías de Telecomunicación",
    affiliation: "Universidade de Vigo · modalidad en inglés",
    portrait: "",
    portraitAlt: "Retrato de Lucía",
    contactLink: "Ir a contacto",
    contactLabel: "Correo electrónico",
    contactValue: "Lucia-C-S",
  },
  navigation: {
    ariaLabel: "Navegación principal",
    editorial: "Editorial",
    projects: "Proyectos",
    trajectory: "Trayectoria",
    contact: "Contacto",
  },
  editorial: {
    heading: "Sobre mí",
    introduction: "Diseño el software y dirijo el equipo. Estudio Ingeniería de Telecomunicación en inglés y soy CEO y jefa de Software de UVigo SpaceLab.",
    quote: "Mi propósito es ayudar a otros.",
  },
  projects: {
    heading: "Proyecto destacado",
    imagePendingLabel: "Imagen pendiente",
    fieldLabels: {
      problem: "Problema",
      role: "Mi función",
      technology: "Tecnología",
      result: "Resultado",
    },
    items: [
      {
        title: "SLAP, SpaceLab Application Protocol",
        problem: "El protocolo SLAP cubre la necesidad de una capa de aplicación dedicada para el intercambio estructurado de servicios, mensajes y formatos de datos entre entidades emisoras y receptoras.",
        role: "Define una abstracción específica de misión que garantiza definiciones uniformes de servicios, semántica consistente de mensajes y representación determinista de datos entre todos los nodos participantes.",
        technology: "Basado en ECSS PUS y CCSDS SPP, SLAP utiliza cabeceras primarias y secundarias dinámicas, peticiones, informes y estructuras de paquete para telecomandos y telemetría.",
        result: "Permite interacciones estandarizadas de comando y telemetría, separación clara de servicios, interoperabilidad entre ordenadores heterogéneos y operaciones autónomas o iniciadas desde tierra.",
        imageAlt: "Representación del protocolo SLAP",
      },
    ],
  },
  trajectory: {
    heading: "Trayectoria",
    entries: [
      { title: "UVigo SpaceLab", detail: "CEO y jefa del departamento de Software: liderazgo, negociación, equipos multidisciplinares y planificación estratégica. Pósteres científicos en SSSIF 2026 y NewSpace 2026." },
      { title: "DAAT", detail: "Vicepresidenta de la Delegación de Alumnos de la Escola de Enxeñaría de Telecomunicación." },
      { title: "CEET", detail: "Miembro del Consejo Estatal de Estudiantes de Telecomunicaciones." },
      { title: "CEUVi", detail: "Secretaria y vocal de la Coordinación de Campus de Vigo del Consejo de Estudiantes de la Universidade de Vigo." },
      { title: "Foro Tecnolóxico de Emprego", detail: "Colaboradora en la XXV edición y coordinadora de asistencia en la XXVI." },
    ],
  },
  press: [
    { date: "2026-12-01", outlet: "GaliciaPress", text: "Cuatro alumnas reciben los Premios GirlGeekPower en Vigo", href: "https://www.galiciapress.es/articulo/sociedad/20261201/6116928-cuatro-alumnas-reciben-premios-girlgeekpower-vigo" },
    { date: "2026-06-18", outlet: "Escola de Enxeñaría de Telecomunicación", text: "TelecoVigo participou na xornada final dos Polos Creativos na Cidade da Cultura.", href: "https://teleco.uvigo.es/novas/2026/06/telecovigo-participou-na-xornada-final-dos-polos-creativos-na-cidade-da-cultura/" },
    { date: "2025-05-27", outlet: "Metropolitano", text: "Estudiantes de la UVigo ponen el foco en el transporte público e infraestructuras en su primera asamblea", href: "https://metropolitano.gal/enfoque/estudiantes-de-la-uvigo-ponen-el-foco-en-el-transporte-publico-e-infraestructuras-en-su-primera-asamblea/" },
    { date: "2025-01-17", outlet: "DUVI, diario de la Universidade de Vigo", text: "Enxeñaría de Telecomunicación fai valer o talento das súas novas alumnas e alumnos", href: "https://www.uvigo.gal/en/university/communication/duvi/enxenaria-telecomunicacion-fai-valer-talento-suas-novas-alumnas-alumnos" },
    { date: "2024-12-15", outlet: "Atlántico", text: "Una alumna del IES Soutomaior, premio extraordinario de Bachiller", href: "https://www.atlantico.net/soutomaior/alumna-ies-soutomaior-premio-extraordinario_1_20241215-3339407.html" },
    { date: "2024-12-14", outlet: "Pontevedra Viva", text: "Cinco estudiantes del entorno de Pontevedra, entre los 20 premios extraordinarios de Bachillerato de la Xunta", href: "https://www.pontevedraviva.com/es/general/cinco-estudiantes-zona-pontevedra-20-premios-extraordinarios-bachillerato_501921_102.html" },
    { date: "2022-11-07", outlet: "Diario de Pontevedra", text: "Premio para tres alumnos de los IES Torrente Ballester, Chan do Monte y Soutomaior", href: "https://www.diariodepontevedra.es/articulo/pontevedra/premio-alumnos-ies-torrente-chan-do-monte-soutomaior/202211072325441226048.html" },
  ],
  ticker: ["CEO de UVigo SpaceLab", "Jefa de Software", "Pósteres en SSSIF 2026 y NewSpace 2026", "Premio Extraordinario de Bachillerato", "Talleres de robótica y herramientas digitales", "Mi propósito: ayudar a otros"],
  hero: "",
  mosaic: [
    { src: "", caption: "Retrato" },
    { src: "", caption: "SSSIF 2026" },
    { src: "", caption: "NewSpace 2026" },
    { src: "", caption: "Talleres" },
    { src: "", caption: "Premios" },
  ],
  news: {
    kicker: "SSSIF 2026",
    heading: "SLAP: hablar con un satélite",
    text: "Mi póster presenta el desarrollo del protocolo SLAP, basado en los estándares PUS, para la transmisión y recepción de telecomandos y telemetría.",
    ground: "Tierra",
    space: "Satélite",
    up: "Telecomandos",
    down: "Telemetría",
    image: "",
  },
  chapters: [
    { id: "expediente", heading: "Premios al expediente", items: ["MEGABAU 2024", "Mejores expedientes de entrada en la EET, 2024", "Excelencia académica al inicio del grado, UVigo 2024/2025", "Premio Extraordinario al Rendimiento Académico de ESO, 2022", "Premio Extraordinario de Bachillerato, 2024", "Accésit en los Premios GirlGeekPower, 2026"] },
    { id: "talleres", heading: "Enseñar para acercar", text: "Talleres de robótica y herramientas digitales, desde primaria hasta ciclos medios y superiores de informática y telecomunicaciones.", items: [] },
  ],
  contact: {
    heading: "Contacto",
    introduction: "Si su proyecto necesita criterio técnico y coordinación, hablemos.",
    items: [
      { label: "GitHub", value: "Lucia-C-S", href: "https://github.com/Lucia-C-S" },
    ],
  },
  colophon: {
    heading: "Colofón",
    credits: "Portfolio creado con Astro, TypeScript y CSS propio.",
    typefaces: "Tipografías: Lexend, Special Elite y Caveat Brush, alojadas en el proyecto.",
  },
} satisfies PortfolioContent;
