import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { BookDetailPage } from './pages/BookDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { LegalPage } from './pages/LegalPage';
import { BlogHomePage } from './pages/BlogHomePage';
import { BlogCategoryPage } from './pages/BlogCategoryPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { AboutAuthorPage } from './pages/AboutAuthorPage';
import { ScrollToTop } from './components/ScrollToTop';
import { ScrollToTopButton } from './components/ScrollToTopButton';

export const AppRoutes: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* ==================================================================
            NIVEL 1: Página de Inicio (Home)
            ================================================================== */}
        <Route path="/" element={<HomePage />} />
        <Route path="/victoriamaciass" element={<Navigate to="/" replace />} />

        {/* ==================================================================
            NIVEL 2: Páginas de Categoría
            ================================================================== */}
        <Route path="/mascotas" element={<CategoryPage categorySlug="mascotas" />} />
        <Route path="/mente-emociones" element={<CategoryPage categorySlug="mente-emociones" />} />
        <Route path="/crecimiento-personal" element={<CategoryPage categorySlug="crecimiento-personal" />} />
        <Route path="/cuerpo-salud" element={<CategoryPage categorySlug="cuerpo-salud" />} />
        <Route path="/cocina" element={<CategoryPage categorySlug="cocina" />} />
        <Route path="/manos-misterio" element={<CategoryPage categorySlug="manos-misterio" />} />

        {/* ==================================================================
            SOBRE LA AUTORA
            ================================================================== */}
        <Route path="/sobre-la-autora" element={<AboutAuthorPage />} />

        {/* ==================================================================
            PÁGINAS LEGALES
            ================================================================== */}
        <Route path="/politica-privacidad" element={<LegalPage slug="politica-privacidad" />} />
        <Route path="/politica-cookies" element={<LegalPage slug="politica-cookies" />} />
        <Route path="/terminos-condiciones" element={<LegalPage slug="terminos-condiciones" />} />
        <Route path="/aviso-legal" element={<LegalPage slug="aviso-legal" />} />

        {/* ==================================================================
            BLOG EDITORIAL
            ================================================================== */}
        <Route path="/blog" element={<BlogHomePage />} />
        <Route path="/blog/mascotas" element={<BlogCategoryPage categorySlug="mascotas" />} />
        <Route path="/blog/mente" element={<BlogCategoryPage categorySlug="mente" />} />
        <Route path="/blog/crecimiento" element={<BlogCategoryPage categorySlug="crecimiento" />} />
        <Route path="/blog/cuerpo" element={<BlogCategoryPage categorySlug="cuerpo" />} />
        <Route path="/blog/cocina" element={<BlogCategoryPage categorySlug="cocina" />} />
        <Route path="/blog/manos" element={<BlogCategoryPage categorySlug="manos" />} />
        <Route path="/blog/:categoria/:slug" element={<BlogArticlePage />} />

        {/* ==================================================================
            NIVEL 3: Páginas de Libro individuales (ej. /varices, /gallinas, /gatos)
            ================================================================== */}
        <Route path="/:slug" element={<BookDetailPage />} />

        {/* Página de error 404 personalizada */}
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <ScrollToTopButton />
    </>
  );
};
