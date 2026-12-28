import full from '../assets/projects/frcho.webp';
import small from '../assets/projects/frcho-small.webp';
import motoFull from '../assets/projects/motoradar.webp';
import motoSmall from '../assets/projects/motoradar-small.webp';
import agroFull from '../assets/projects/tcu-584.webp';
import agroSmall from '../assets/projects/tcu-584-small.webp';
import numoraDetail from '../assets/projects/numora-detalle.webp';
import numoraDetailSmall from '../assets/projects/numora-detalle-small.webp';
import numoraDashboard from '../assets/projects/numora-mis-rifas.webp';
import numoraDashboardSmall from '../assets/projects/numora-mis-rifas-small.webp';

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
  published: { en: 'Published', es: 'Publicado' },
  completed: { en: 'Completed', es: 'Completado' },
};

const numora = {
  slug: 'numora',
  name: 'Numora',
  type: { es: 'Gestión de rifas', en: 'Raffle management' },
  description: {
    es: 'Numora permite registrar ventas de rifas y consultar los cobros y saldos pendientes en colones costarricenses. El acceso requiere una cuenta autorizada.',
    en: 'Numora helps raffle organizers track ticket sales, payments and outstanding balances in Costa Rican colones. An authorized account is required.',
  },
  details: {
    es: 'Cada cuenta autorizada puede gestionar sus propias rifas de hasta 10 000 números. La cuadrícula distingue los números libres, los pendientes de pago y los pagados. El organizador puede buscar una venta, actualizar un cobro y compartir una imagen de la disponibilidad sin revelar nombres ni teléfonos.',
    en: 'Each authorized account can manage raffles with up to 10,000 numbers. The grid shows which numbers are available, awaiting payment or paid. Organizers can look up a sale, record a payment and share an image of available numbers without revealing buyers’ names or phone numbers.',
  },
  stack: ['React', 'Vite', 'Supabase', 'PostgreSQL', 'Canvas API'],
  status: 'published',
  github: 'https://github.com/FernandoSZM/Numora',
  demo: 'https://numoranancore.netlify.app/inicio-sesion',
  demoLabel: { es: 'Abrir Numora', en: 'Open Numora' },
  preview: {
    src: numoraDetail,
    srcSet: `${numoraDetailSmall} 800w, ${numoraDetail} 1541w`,
    width: 1541,
    height: 871,
    alt: {
      es: 'Detalle de una rifa en Numora con el total recaudado, el saldo pendiente y la cuadrícula de números disponibles, pendientes y pagados.',
      en: 'Numora raffle details showing money collected, the outstanding balance and a grid of available, unpaid and paid numbers.',
    },
  },
  secondaryPreview: {
    src: numoraDashboard,
    srcSet: `${numoraDashboardSmall} 800w, ${numoraDashboard} 1541w`,
    width: 1541,
    height: 871,
    alt: {
      es: 'Panel Mis rifas de Numora con el resumen de ventas y cobros y una tarjeta que muestra el avance de la rifa de fin de año.',
      en: 'Numora’s My Raffles dashboard with a summary of sales and payments and a card showing progress on the year-end raffle.',
    },
  },
};

const lottoLab = {
  slug: 'lottolab-cr',
  name: 'LottoLab CR',
  type: { es: 'Análisis de datos', en: 'Data analysis' },
  description: {
    es: 'LottoLab CR analiza el historial de Nuevos Tiempos de Costa Rica. Permite explorar frecuencias y transiciones entre sorteos y comparar modelos experimentales con resultados históricos.',
    en: 'LottoLab CR explores past draws of Costa Rica’s Nuevos Tiempos lottery. It shows number frequencies and transitions between draws and tests experimental models against historical results.',
  },
  stack: ['Python', 'pandas', 'Streamlit', 'PostgreSQL', 'scikit-learn'],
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
    en: 'FRCHO’s online store lets shoppers filter clothing by category, compare prices in Costa Rican colones and review quantities and subtotals in their shopping bag.',
    es: 'La tienda de FRCHO permite filtrar prendas por categoría, comparar precios en colones y revisar las cantidades y el subtotal en la bolsa de compras.',
  },
  stack: ['React', 'Vite', 'CSS'],
  status: 'published',
  github: 'https://github.com/FernandoSZM/tienda-ropa-react',
  demo: 'https://gilded-gumdrop-ff6d2c.netlify.app',
  preview: frchoPreview,
};

const tcu584 = {
  slug: 'tcu-584',
  name: 'TCU-584',
  type: { en: 'Educational website', es: 'Sitio web educativo' },
  description: {
    en: 'AgroGames brings together three educational games. Players protect crops from pests, match fruit in AlimentaMatch and sort waste against the clock in EcoClasificación.',
    es: 'AgroGames reúne tres juegos educativos. Los participantes protegen cultivos de las plagas, combinan frutas en AlimentaMatch y clasifican residuos a contrarreloj en EcoClasificación.',
  },
  stack: ['HTML', 'CSS', 'JavaScript', 'Canvas API'],
  status: 'completed',
  github: 'https://github.com/FernandoSZM/TCU-584',
  demo: 'https://agrogamestcu.netlify.app',
  preview: {
    src: agroFull,
    srcSet: `${agroSmall} 800w, ${agroFull} 1440w`,
    width: 1440,
    height: 900,
    alt: {
      es: 'Portada de AgroGames con el acceso a los tres juegos educativos.',
      en: 'AgroGames homepage with links to the three educational games.',
    },
  },
};

const motoRadar = {
  slug: 'motoradar-cr',
  name: 'MotoRadar CR',
  type: { es: 'Seguimiento de precios', en: 'Price tracking' },
  description: {
    es: 'MotoRadar CR permite guardar anuncios de motos, filtrar por presupuesto y consultar el historial de precios en colones. Cada cambio de precio que registra el usuario queda asociado a la moto.',
    en: 'MotoRadar CR lets shoppers save motorcycle listings, filter by budget and review price changes in Costa Rican colones. Each price update they enter becomes part of the motorcycle’s history.',
  },
  stack: ['Go', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
  status: null,
  github: 'https://github.com/FernandoSZM/moto-radar-cr',
  demo: null,
  preview: {
    src: motoFull,
    srcSet: `${motoSmall} 800w, ${motoFull} 1586w`,
    width: 1586,
    height: 992,
    credits: '/project-credits.txt',
    alt: {
      es: 'Motos guardadas en MotoRadar CR con el filtro de presupuesto y los precios de la Honda Hornet 500 y la Honda Navi.',
      en: 'Saved motorcycles in MotoRadar CR with a budget filter and prices for the Honda Hornet 500 and Honda Navi.',
    },
  },
};

export const featuredProjects = [numora, lottoLab, frcho];
export const secondaryProjects = [tcu584, motoRadar];
export const projects = [...featuredProjects, ...secondaryProjects];
