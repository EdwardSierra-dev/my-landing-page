// ─────────────────────────────────────────────────────────────
//  Todo el contenido del sitio vive aquí. Edita este archivo
//  para cambiar textos, precios, contacto o testimonios.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Edward Sierra',
  role: 'Ingeniero de Sistemas · Ingeniero QA · Desarrollo web',
  url: 'https://edward-sierra.vercel.app',
  description:
    'Edward Sierra, Ingeniero de Sistemas con más de 9 años en tecnología. Creo páginas web para negocios y certifico software para que cumpla con las expectativas de los clientes. Desde Barranquilla, Colombia, y en remoto.',
  location: 'Barranquilla, Colombia · Trabajo remoto',
};

export const contact = {
  email: 'edward.sierrac@gmail.com',
  // Número en formato internacional, solo dígitos (57 = Colombia).
  whatsapp: '573004852130',
  whatsappLabel: '+57 300 485 2130',
  linkedin: 'https://www.linkedin.com/in/edwardsierracastellon/',
  github: 'https://github.com/EdwardSierra-dev',
  // Pega aquí tu enlace de Calendly para mostrar el botón "Agendar llamada".
  // Si lo dejas vacío, el botón no aparece.
  calendly: '',
};

export const stats = [
  { value: '9+', label: 'años trabajando en tecnología' },
  { value: '4+', label: 'años asegurando la calidad del software' },
  { value: '4', label: 'sitios web publicados para empresas' },
];

export const companies = ['Rhiscom', 'Choucair Testing', 'Olímpica', 'Alubaq', 'Game Tester'];

export type Service = {
  id: string;
  title: string;
  pitch: string;
  forWho: string;
  includes: string[];
  // Escribe un precio (ej. "Desde $1.200.000 COP") o déjalo vacío
  // para mostrar "Cotización sin costo".
  price: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    id: 'web',
    title: 'Página web para tu negocio',
    pitch: 'Un sitio rápido y profesional que explica lo que haces y convierte visitas en clientes.',
    forWho: 'Emprendedores, profesionales independientes y pymes.',
    includes: [
      'Diseño adaptado a celular, tablet y computador',
      'Botón de WhatsApp y formulario de contacto',
      'Optimizado para aparecer en Google',
      'Publicación con dominio propio y HTTPS',
      'Pruebas de calidad antes de entregar',
    ],
    price: '',
    featured: true,
  },
  {
    id: 'qa',
    title: 'Pruebas de calidad (QA) para tu software',
    pitch: 'Encuentro los errores antes que tus clientes, para que lances con tranquilidad.',
    forWho: 'Empresas y equipos que desarrollan apps, sistemas o tiendas en línea.',
    includes: [
      'Plan y casos de prueba a la medida',
      'Pruebas funcionales en web y Android',
      'Reporte claro de errores en Jira o Azure DevOps',
      'Pruebas de rendimiento con JMeter',
    ],
    price: '',
  },
  {
    id: 'auto',
    title: 'Automatización de pruebas',
    pitch: 'Pruebas que se ejecutan solas en cada cambio y te ahorran horas de revisión manual.',
    forWho: 'Equipos de desarrollo que quieren publicar más rápido y con menos fallas.',
    includes: [
      'Automatización con Serenity BDD, Screenplay o Karate',
      'Pruebas de API y de interfaz',
      'Integración con tu repositorio (Git y GitHub)',
      'Capacitación para tu equipo',
    ],
    price: '',
  },
];

export const process = [
  { title: 'Conversamos', text: 'Una llamada corta y sin costo para entender tu negocio y lo que necesitas.' },
  { title: 'Propuesta clara', text: 'Te envío alcance, tiempos y precio por escrito. Sin letra pequeña.' },
  { title: 'Construyo y pruebo', text: 'Te muestro avances y pruebo cada parte para que todo funcione bien.' },
  { title: 'Entrega y soporte', text: 'Publicamos, te enseño a usarlo y te acompaño después del lanzamiento.' },
];

export const experience = [
  {
    role: 'QA Tester Freelance',
    company: 'Videojuego (beta cerrada)',
    period: '2026 – Actualidad',
    summary:
      'Pruebas manuales en la beta cerrada de un videojuego para PC, antes de su lanzamiento.',
    highlights: [
      '2 ciclos de pruebas completados',
      'Reporte de errores de jugabilidad, rendimiento y estabilidad',
    ],
  },
  {
    role: 'Ingeniero QA',
    company: 'Rhiscom',
    period: 'Jul. 2024 – Actualidad',
    summary:
      'Aseguro la calidad de los sistemas de punto de venta (POS) de las tiendas Olímpica, una de las principales cadenas de retail en Colombia.',
    highlights: [
      'Diseño de casos de prueba en TestLink y Jira',
      'Pruebas manuales y automatizadas en Visor, GUI y cajas de autoservicio (SCO)',
      'Participé en definir la metodología de pruebas del área QA',
      'Lideré capacitaciones de JMeter para el equipo',
    ],
  },
  {
    role: 'Analista de Pruebas de Software',
    company: 'Choucair Testing',
    period: 'Sep. 2022 – Abr. 2024',
    summary:
      'Pruebas funcionales y no funcionales para clientes del sector financiero y bancario, en Colombia y Brasil.',
    highlights: [
      'Automaticé la validación de formularios de declaraciones de cambio de divisas',
      'Suites de regresión para aplicaciones Android',
      'Gestión y reporte de defectos en Azure DevOps',
      'Automatización con Selenium, Java y el patrón Screenplay',
    ],
  },
  {
    role: 'Ingeniero de Sistemas',
    company: 'Alumbrado Público de Barranquilla (Alubaq)',
    period: 'Sep. 2017 – Sep. 2022',
    summary:
      'Infraestructura TI y desarrollo web para la empresa de alumbrado público de Barranquilla.',
    highlights: [
      'Plan de mantenimiento que extendió 40% la vida útil de los equipos',
      'Diseñé y desarrollé el primer portal web de la empresa',
      'Lideré el despliegue de una app para cerrar reportes de fallas de alumbrado',
      'Windows Server, FreeNAS, pfSense y servidores Linux',
    ],
  },
];

export const skills = [
  { group: 'Pruebas y automatización', items: ['Serenity BDD', 'Screenplay', 'Karate', 'Selenium', 'JMeter', 'TestLink', 'Fundamentos ISTQB'] },
  { group: 'Desarrollo web', items: ['HTML y CSS', 'JavaScript', 'React', 'Astro', 'WordPress', 'Elementor'] },
  { group: 'Lenguajes y datos', items: ['Java', 'Python', 'SQL'] },
  { group: 'Herramientas', items: ['Jira', 'Azure DevOps', 'Git y GitHub', 'Linux'] },
];

export const education = {
  degree: 'Ingeniería Informática',
  school: 'Politécnico de la Costa Atlántica',
  period: '2016 – 2021',
};

export const certifications = [
  'Foundations: Data, Data, Everywhere',
  'Ask Questions to Make Data-Driven Decisions',
  'Prepare Data for Exploration',
  'Process Data from Dirty to Clean',
];

export const projects = [
  {
    image: 'alubaq-foto',
    title: 'Alubaq',
    kind: 'Sitio corporativo',
    text: 'Portal web de la empresa de alumbrado público. Ayudó a subir 15% los daños reparados en menos de 48 horas.',
    tags: ['HTML', 'JavaScript', 'Linux / Apache'],
  },
  {
    image: 'blue-foto',
    title: 'Transportes Blue Trans S.A.S',
    kind: 'Sitio corporativo + intranet',
    text: 'Página corporativa con una intranet privada: registro, inicio de sesión y acceso seguro a la información del Sistema Integrado de Gestión.',
    tags: ['WordPress', 'Kubio'],
  },
  {
    image: 'soliwel-foto',
    title: 'Soliwel LTDA',
    kind: 'Sitio de formación',
    text: 'Terminé la implementación del sitio y optimicé la base de datos para publicar nuevos cursos y capacitaciones sin depender de un programador.',
    tags: ['WordPress', 'Elementor'],
  },
  {
    image: 'bioextint',
    title: 'BioExtint',
    kind: 'Catálogo de productos',
    text: 'Sitio con el portafolio de productos y servicios de la empresa, para mejorar su visibilidad y alcance.',
    tags: ['WordPress', 'Elementor'],
  },
];

// Agrega aquí testimonios reales de clientes o compañeros.
// La sección "Lo que dicen" aparece sola cuando hay al menos uno.
// Ejemplo:
// { quote: 'Edward entregó nuestra web a tiempo…', name: 'Nombre Apellido', role: 'Gerente, Empresa' },
export const testimonials: { quote: string; name: string; role: string }[] = [];

export const faqs = [
  {
    q: '¿Cuánto tiempo toma tener mi página web?',
    a: 'Una página de presentación suele estar lista en 2 a 3 semanas, según la cantidad de secciones y qué tan rápido tengamos los textos e imágenes.',
  },
  {
    q: 'No sé nada de tecnología, ¿puedo trabajar contigo?',
    a: 'Sí. Te explico todo en lenguaje sencillo y me encargo de la parte técnica: dominio, publicación y configuración.',
  },
  {
    q: '¿Qué es QA y por qué lo necesita mi empresa?',
    a: 'QA (aseguramiento de calidad) es probar el software antes de que llegue a tus clientes. Encontrar un error antes del lanzamiento cuesta mucho menos que arreglarlo cuando ya afectó tus ventas o tu reputación.',
  },
  {
    q: '¿Trabajas con clientes fuera de Colombia?',
    a: 'Sí. Trabajo de forma remota y ya he participado en proyectos para clientes en Brasil.',
  },
];
