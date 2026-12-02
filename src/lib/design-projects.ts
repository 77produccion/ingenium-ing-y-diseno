import type { Project } from './projects';

// Supplied design references: these are NOT executed construction projects.
const references = [
    {
      title: 'Casa Zolea Homesuites',
      slug: 'casa-zolea-homesuites',
      images: [
        '/assets/construccion/casa-zolea-homesuites/casa-zolea-homesuites-01.webp',
        '/assets/construccion/casa-zolea-homesuites/casa-zolea-homesuites-02.webp',
      ],
    },
    {
      title: 'Portería El Campanario',
      slug: 'porteria-campanario',
      images: [
        '/assets/construccion/porteria-campanario/porteria-campanario-01.webp',
        '/assets/construccion/porteria-campanario/porteria-campanario-02.webp',
      ],
    },
    {
      title: 'Torre Múcura',
      slug: 'torre-mucura',
      images: [
        '/assets/construccion/torre-m%C3%BAcura/torre-mucura-01.webp',
        '/assets/construccion/torre-m%C3%BAcura/torre-mucura-02.webp',
      ],
    },
    {
      title: 'Casa Paipa',
      slug: 'casa-paipa',
      images: [
        '/assets/construccion/casa-paipa/casa-paipa-01.webp',
        '/assets/construccion/casa-paipa/casa-paipa-02.webp',
      ],
    },
    {
      title: 'Torre Macuira',
      slug: 'torre-macuira',
      images: [
        '/assets/construccion/torre-macuira/torre-macuira-01.webp',
        '/assets/construccion/torre-macuira/torre-macuira-02.webp',
      ],
    },
    {
      title: 'Ascensor Origen',
      slug: 'ascensor-origen',
      images: ['/assets/construccion/ascensor-origen/ascensor-origen-01.webp'],
    },
    {
      title: 'Club House',
      slug: 'club-house',
      images: ['/assets/construccion/club-house/club-house-01.webp'],
    },
  ];

export const designProjects: Project[] = references.map(project => ({
  ...project, kind: 'diseno', folder: project.slug,
  subtitle: 'Proyecto exclusivo de diseño', system: '',
  scope: 'Diseño de ingeniería', status: '',
  cover: project.images[0], gallery: project.images,
}));
