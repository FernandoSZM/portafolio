import { projects } from '../../src/data/projects';
import full from '../projects/frcho.webp';
import small from '../projects/frcho-small.webp';

const screenshot = {
  src: full,
  srcSet: `${small} 798w, ${full} 1425w`,
  width: 1425,
  height: 900,
  alt: {
    es: 'Portada de FRCHO con el lema “Own your everyday” sobre una fotografía de una esquina de San José.',
    en: 'FRCHO homepage with “Own your everyday” over a photograph of a San José street corner.',
  },
};

// Keep lab captions separate from the public catalog. The LottoLab README
// names a different draw, so only describe the analysis both sources confirm.
const captions = {
  'lottolab-cr': {
    type: { es: 'Análisis de datos', en: 'Data analysis' },
    description: {
      es: 'Explorá resultados históricos de la lotería de Costa Rica, compará la frecuencia de los números y consultá cálculos de probabilidad.',
      en: 'Explore past Costa Rican lottery results, compare how often numbers appear and review probability calculations.',
    },
  },
  'frcho-clothing-store': { preview: screenshot },
  'tcu-584': { name: 'TCU-584' },
};

export const archive = projects.map(project => {
  const caption = captions[project.slug];
  return {
    ...project,
    ...caption,
    preview: project.preview ?? caption?.preview,
  };
});

export const number = value => String(value).padStart(2, '0');
