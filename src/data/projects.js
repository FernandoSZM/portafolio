import full from '../assets/projects/frcho.webp';
import small from '../assets/projects/frcho-small.webp';

const frchoPreview = {
  src: full,
  srcSet: `${small} 798w, ${full} 1425w`,
  width: 1425,
  height: 900,
  alt: {
    es: 'Portada de FRCHO con el lema “Own your everyday” sobre una fotografía de una esquina de San José.',
    en: 'FRCHO homepage with “Own your everyday” over a photograph of a San José street corner.',
  },
};

// A null field is pending confirmation. Slugs stay stable across languages and lists.
export const projectStatusLabels = {
  'in-progress': { en: 'In progress', es: 'En desarrollo' },
  completed: { en: 'Completed', es: 'Completado' },
};

const numora = {
  slug: 'numora',
  name: 'Numora',
  type: null,
  description: null,
  stack: [],
  status: null,
  github: null,
  demo: null,
  preview: null,
};

const lottoLab = {
  slug: 'lottolab-cr',
  name: 'LottoLab CR',
  type: { es: 'Análisis de datos', en: 'Data analysis' },
  description: {
    es: 'Explorá resultados históricos de la lotería de Costa Rica, compará la frecuencia de los números y consultá cálculos de probabilidad.',
    en: 'Explore past Costa Rican lottery results, compare how often numbers appear and review probability calculations.',
  },
  stack: ['Python', 'Pandas', 'Streamlit'],
  status: 'in-progress',
  github: 'https://github.com/FernandoSZM/LottoLab-CR',
  demo: null,
  preview: null,
};

const frcho = {
  slug: 'frcho-clothing-store',
  name: 'FRCHO Clothing Store',
  type: { en: 'Online store', es: 'Tienda en línea' },
  description: {
    en: 'An online storefront for FRCHO that brings its clothing catalog, prices and product imagery together in one place. Built with React and Vite.',
    es: 'Tienda en línea de FRCHO que reúne su catálogo de ropa, precios e imágenes de producto en un solo lugar. Desarrollada con React y Vite.',
  },
  stack: ['React', 'Vite', 'CSS'],
  status: 'in-progress',
  github: 'https://github.com/FernandoSZM/tienda-ropa-react',
  demo: 'https://gilded-gumdrop-ff6d2c.netlify.app',
  preview: frchoPreview,
};

const tcu584 = {
  slug: 'tcu-584',
  name: 'TCU-584',
  type: { en: 'Educational website', es: 'Sitio web educativo' },
  description: {
    en: 'An educational games website about agriculture, food and waste sorting. It presents these topics through interactive games, using HTML, CSS and JavaScript.',
    es: 'Sitio de juegos educativos sobre agricultura, alimentación y clasificación de residuos. Presenta estos temas mediante juegos interactivos, con HTML, CSS y JavaScript.',
  },
  stack: ['HTML', 'CSS', 'JavaScript'],
  status: 'completed',
  github: 'https://github.com/FernandoSZM/TCU-584',
  demo: 'https://agrogamestcu.netlify.app',
  preview: null,
};

const motoRadar = {
  slug: 'motoradar-cr',
  name: 'MotoRadar CR',
  type: null,
  description: null,
  stack: [],
  status: null,
  github: null,
  demo: null,
  preview: null,
};

export const featuredProjects = [numora, lottoLab, frcho];
export const secondaryProjects = [tcu584, motoRadar];
export const projects = [...featuredProjects, ...secondaryProjects];
