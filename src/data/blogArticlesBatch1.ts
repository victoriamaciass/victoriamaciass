import type { BlogArticle } from '../types/blog';
import { BATCH_1_PART_A } from './articles/batch1PartA';
import { BATCH_1_PART_B } from './articles/batch1PartB';
import { BATCH_1_PART_C } from './articles/batch1PartC';

/**
 * Primer lote editorial (Semana 1 — seis artículos, uno por categoría),
 * revisados y reescritos conforme a src/data/ESTANDAR_EDITORIAL_BLOG.md.
 * IDs editoriales: 001, 021, 041, 061, 081 y 101.
 */
export const BLOG_ARTICLES_BATCH_1: BlogArticle[] = [
  ...BATCH_1_PART_A,
  ...BATCH_1_PART_B,
  ...BATCH_1_PART_C,
];
