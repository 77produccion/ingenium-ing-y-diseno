import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { designProjects } from './design-projects';

const getProjectGallery = (folder: string) => {
  const folderFiles = readdirSync(resolve(process.cwd(), 'public', 'assets', 'proyectos', folder), { withFileTypes: true });
  return folderFiles
    .filter((file) => file.isFile() && /\.webp$/i.test(file.name))
    .sort((first, second) => first.name.localeCompare(second.name, 'es', { numeric: true }))
    .map((file) => `/assets/proyectos/${encodeURIComponent(folder)}/${encodeURIComponent(file.name)}`);
};

export interface Project {
  slug: string;
  kind: 'obra' | 'diseno';
  title: string;
  folder: string;
  subtitle: string;
  system: string;
  scope: string;
  status: string;
  cover: string;
  gallery: string[];
}

export const residentialProjects: Project[] = [
  {
    title: 'Casa Tesoro 27 Campestre',
    slug: 'tesoro-27',
    kind: 'obra',
    folder: 'tesoro-27',
    subtitle: 'Vivienda de un piso',
    system: 'Mampostería confinada',
    scope: 'Construcción integral, de principio a fin',
    status: 'Finalizada',
    cover: '/assets/proyectos/tesoro-27/IMG-20250714-WA0011.webp',
    gallery: [],
  },
  {
    title: 'Casa KAAM',
    slug: 'casa-kaam',
    kind: 'obra',
    folder: 'casa-kaam',
    subtitle: 'Vivienda de dos pisos',
    system: 'Mampostería confinada',
    scope: 'Construcción integral, de principio a fin',
    status: 'Finalizada',
    cover: '/assets/proyectos/casa-kaam/20250109_160420.webp',
    gallery: [],
  },
  {
    title: 'Casa Gaia',
    slug: 'casa-diana',
    kind: 'obra',
    folder: 'casa-diana',
    subtitle: 'Casa Diana Providencia · Vivienda de dos pisos',
    system: 'Demolición y mampostería confinada',
    scope: 'Construcción integral, de principio a fin',
    status: 'Finalizada',
    cover: '/assets/proyectos/casa-diana/DJI_20251118095139_0121_D.webp',
    gallery: [],
  },
  {
    title: 'Casa La Patria Mz 28 Cs 14',
    slug: 'la-patria',
    kind: 'obra',
    folder: 'la-patria',
    subtitle: 'Vivienda campestre de dos pisos',
    system: 'Mampostería confinada',
    scope: 'Construcción integral, de principio a fin',
    status: 'Finalizada',
    cover: '/assets/proyectos/la-patria/IMG-20240923-WA0027.webp',
    gallery: [],
  },
  {
    title: 'Casa La Patria Mz 28 Cs 15',
    slug: 'mercamos-la-patria',
    kind: 'obra',
    folder: 'mercamos-la-patria',
    subtitle: 'Vivienda campestre de dos pisos',
    system: 'Mampostería confinada',
    scope: 'Construcción integral, de principio a fin',
    status: 'Finalizada',
    cover: '/assets/proyectos/mercamos-la-patria/IMG-20250204-WA0055.webp',
    gallery: [],
  },
  {
    title: 'Aldeas Campestre Casa 38',
    slug: 'casa-campestre-38',
    kind: 'obra',
    folder: 'casa-campestre-38',
    subtitle: 'Vivienda campestre de un piso',
    system: 'Estructura en pórticos metálicos',
    scope: 'Construcción integral, de principio a fin',
    status: 'Finalizada',
    cover: '/assets/proyectos/casa-campestre-38/IMG-20260416-WA0038.webp',
    gallery: [],
  },
  {
    title: 'Aldeas Campestre Casa 6',
    slug: 'casa-campestre-6',
    kind: 'obra',
    folder: 'casa-campestre-6',
    subtitle: 'Vivienda campestre de un piso',
    system: 'Estructura en pórticos metálicos',
    scope: 'Construcción integral, de principio a fin',
    status: 'En ejecución',
    cover: '/assets/proyectos/casa-campestre-6/IMG-20261006-WA0006.webp',
    gallery: [],
  },
];

export const technicalProjects: Project[] = [
  {
    title: 'Locales Comerciales Granada',
    slug: 'jorge-castano',
    kind: 'obra',
    folder: 'jorge-castaño',
    subtitle: 'Jorge Castaño · Edificación de tres pisos',
    system: 'Sistema aporticado',
    scope: 'Construcción integral',
    status: 'En ejecución',
    cover: '/assets/proyectos/jorge-castaño/20260523_105641.webp',
    gallery: [],
  },
  {
    title: 'Ampliación Hostal El Viajero',
    slug: 'ampliacion-el-viajero',
    kind: 'obra',
    folder: 'ampliacion-el-viajero',
    subtitle: 'Salento · Ampliación del segundo piso',
    system: 'Sistema aporticado',
    scope: 'Construcción integral',
    status: 'En ejecución',
    cover: '/assets/proyectos/ampliacion-el-viajero/IMG-20260906-WA0004.webp',
    gallery: [],
  },
  {
    title: 'Subestación Molinos CHEC',
    slug: 'subestacion-chec',
    kind: 'obra',
    folder: 'subestacion-chec',
    subtitle: 'Infraestructura energética',
    system: 'Subestación eléctrica',
    scope: 'Supervisión técnica independiente',
    status: '',
    cover: '/assets/proyectos/subestacion-chec/IMG-20241108-WA0017.webp',
    gallery: [],
  },
  {
    title: 'Casas Campestres Campomadero',
    slug: 'campo-madero',
    kind: 'obra',
    folder: 'campo-madero',
    subtitle: 'Complejo residencial',
    system: 'Viviendas campestres',
    scope: 'Supervisión técnica del proyecto',
    status: '',
    cover: '/assets/proyectos/campo-madero/IMG-20240619-WA0006.webp',
    gallery: [],
  },
];

for (const project of [...residentialProjects, ...technicalProjects]) {
  project.gallery = getProjectGallery(project.folder);
}

export const projectGroups = [
  {
    id: 'residencial',
    title: 'Vivienda campestre y residencial',
    description: 'Construcción integral',
    projects: residentialProjects,
  },
  {
    id: 'tecnico',
    title: 'Comercial, institucional y supervisión técnica',
    description: 'Obras y acompañamiento especializado',
    projects: technicalProjects,
  },
];


export const allProjects: Project[] = [...residentialProjects, ...technicalProjects, ...designProjects];
export const projectPath = (project: { slug: string }) => `/proyectos/${project.slug}`;
