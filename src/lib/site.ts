export const SITE_URL = 'https://ingeniumingenieria.com';
export const SITE_NAME = 'INGENIUM Ingeniería & Diseño';
export const sitePages = [
  { path: '/', label: 'Inicio' },
  { path: '/servicios', label: 'Servicios' },
  { path: '/consultoria', label: 'Consultoría' },
  { path: '/construccion', label: 'Construcción' },
  { path: '/proyectos', label: 'Proyectos' },
  { path: '/nosotros', label: 'Nosotros' },
  { path: '/equipo', label: 'Equipo' },
  { path: '/contacto', label: 'Contacto' },
  { path: '/mapa-del-sitio', label: 'Mapa del sitio' },
  { path: '/politica-de-datos', label: 'Tratamiento de datos personales' },
  { path: '/politica-de-cookies', label: 'Cookies y almacenamiento' },
];
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;
