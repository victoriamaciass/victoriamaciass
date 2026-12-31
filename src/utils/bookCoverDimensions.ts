export interface ImageDimensions {
  width: number;
  height: number;
}

const DEFAULT_COVER_DIMENSIONS: ImageDimensions = {
  width: 600,
  height: 733,
};

/**
 * Dimensiones intrínsecas reales (en píxeles) verificadas directamente sobre
 * los archivos de portada oficiales alojados en ImageKit.
 * Las 29 portadas no listadas aquí son exactamente 600 x 733 px.
 */
const BOOK_COVER_DIMENSION_OVERRIDES: Record<string, ImageDimensions> = {
  // Portadas cuadradas 600 x 600 px (9 libros)
  varices: { width: 600, height: 600 },
  habitos: { width: 600, height: 600 },
  'carnes-rojas': { width: 600, height: 600 },
  'recetas-pollo': { width: 600, height: 600 },
  'sabores-irresistibles': { width: 600, height: 600 },
  'recetas-variadas': { width: 600, height: 600 },
  'cocina-deliciosa': { width: 600, height: 600 },
  'cocina-espanol': { width: 600, height: 600 },
  'sistema-inmunologico': { width: 600, height: 600 },
  // Portadas verticales con dimensiones específicas (2 libros)
  'galletas-epicas': { width: 490, height: 600 },
  sudoracion: { width: 400, height: 489 },
};

export const getBookCoverDimensions = (slug: string): ImageDimensions => {
  return BOOK_COVER_DIMENSION_OVERRIDES[slug] || DEFAULT_COVER_DIMENSIONS;
};
