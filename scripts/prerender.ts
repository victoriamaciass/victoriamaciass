process.env.NODE_ENV = 'production';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import type { RouteSeoData } from '../src/data/seoRegistry';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const distSsrDir = path.resolve(rootDir, 'dist-ssr');

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function prerender() {
  console.log('🚀 Iniciando proceso de prerenderizado estático (SSG)...');

  // 1. Verificar que dist/index.html exista
  const templatePath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('❌ No se encontró dist/index.html. Ejecute `vite build` antes de prerenderizar.');
  }
  const rawTemplate = fs.readFileSync(templatePath, 'utf-8');

  // 2. Compilar bundle SSR con Vite estrictamente en modo production
  console.log('📦 Compilando bundle de servidor (entry-server.tsx)...');
  await build({
    mode: 'production',
    logLevel: 'warn',
    define: {
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
    build: {
      ssr: path.resolve(rootDir, 'src/entry-server.tsx'),
      outDir: distSsrDir,
      emptyOutDir: true,
    },
    ssr: {
      noExternal: ['react-router-dom', 'react-router'],
    },
    configFile: path.resolve(rootDir, 'vite.config.ts'),
  });

  // 3. Importar dinámicamente la función render de dist-ssr y el registro SEO
  const serverEntryFile = path.resolve(distSsrDir, 'entry-server.js');
  const serverEntryUrl = pathToFileURL(serverEntryFile).href;
  const { render } = await import(serverEntryUrl);

  const { getAllPublicRoutes, getSeoForRoute } = await import('../src/data/seoRegistry');
  const { LEGAL_ROUTES_ORDER } = await import('../src/data/legalDocuments');
  const excludedLegalRoutes = new Set<string>(LEGAL_ROUTES_ORDER.map((slug) => `/${slug}`));

  const routes = getAllPublicRoutes();
  console.log(`🌐 Prerenderizando ${routes.length} rutas públicas...`);

  let processedCount = 0;

  for (const route of routes) {
    const seo: RouteSeoData | undefined = getSeoForRoute(route);
    if (!seo) {
      console.warn(`⚠️ Advertencia: No se encontraron metadatos para la ruta: ${route}`);
      continue;
    }

    // Renderizar JSX a HTML del cuerpo
    const appHtml = render(route);

    // Inyectar en la plantilla
    let pageHtml = rawTemplate;

    // 1. Inyectar contenido en #root
    pageHtml = pageHtml.replace(
      /<div id="root">[\s\S]*?<\/div>/,
      `<div id="root">${appHtml}</div>`
    );

    // 2. Reemplazar Title
    pageHtml = pageHtml.replace(
      /<title>.*?<\/title>/,
      `<title>${escapeHtml(seo.title)}</title>`
    );

    // 3. Reemplazar Meta Description
    pageHtml = pageHtml.replace(
      /<meta\s+name="description"\s+content=".*?"\s*\/?>/,
      `<meta name="description" content="${escapeHtml(seo.description)}" />`
    );

    // 3b. Inyectar o reemplazar Meta Keywords si está presente
    if (seo.keywords) {
      if (pageHtml.includes('<meta name="keywords"')) {
        pageHtml = pageHtml.replace(
          /<meta\s+name="keywords"\s+content=".*?"\s*\/?>/,
          `<meta name="keywords" content="${escapeHtml(seo.keywords)}" />`
        );
      } else {
        pageHtml = pageHtml.replace(
          '</head>',
          `  <meta name="keywords" content="${escapeHtml(seo.keywords)}" />\n</head>`
        );
      }
    } else if (route === '/sobre-la-autora' || (route.startsWith('/blog') && !seo.keywords) || route === '/motivacion' || route === '/mente' || route === '/numeros' || route === '/varices' || route === '/sudoracion' || route === '/celulitis' || route === '/metabolismo' || route === '/desintoxica' || route === '/desintoxicar-peso' || route === '/fertilidad' || route === '/keto' || route === '/conjuros' || route === '/ensaladas-sabores' || route === '/ensaladas-150' || route === '/recetas-bajar-peso' || route === '/recetas-fitness' || route === '/recetas-quinoa' || route === '/aderezos' || route === '/arte-paella' || route === '/paellas-100' || route === '/arroces-alma' || route === '/carnes-rojas' || route === '/sabores-irresistibles' || route === '/recetas-pollo' || route === '/recetas-variadas' || route === '/cocina-deliciosa' || route === '/cocina-espanol' || route === '/freidora-aire' || route === '/galletas-epicas' || route === '/sistema-inmunologico' || route === '/politica-privacidad' || route === '/politica-cookies' || route === '/terminos-condiciones' || route === '/aviso-legal') {
      pageHtml = pageHtml.replace(/\s*<meta\s+name="keywords"\s+content=".*?"\s*\/?>\r?\n?/, '\n');
    }

    // 3c. Reemplazar Meta Robots (noindex, follow en páginas legales; index, follow en páginas indexables)
    pageHtml = pageHtml.replace(
      /<meta\s+name="robots"\s+content=".*?"\s*\/?>/,
      `<meta name="robots" content="${escapeHtml(seo.robots || 'index, follow')}" />`
    );

    // 4. Reemplazar Canonical
    pageHtml = pageHtml.replace(
      /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/,
      `<link rel="canonical" href="${seo.canonical}" />`
    );

    // 5. Reemplazar Open Graph
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/,
      `<meta property="og:title" content="${escapeHtml(seo.ogTitle)}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/,
      `<meta property="og:description" content="${escapeHtml(seo.ogDescription)}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/,
      `<meta property="og:url" content="${seo.ogUrl}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:image"\s+content=".*?"\s*\/?>/,
      `<meta property="og:image" content="${seo.ogImage}" />`
    );
    if (seo.ogType) {
      pageHtml = pageHtml.replace(
        /<meta\s+property="og:type"\s+content=".*?"\s*\/?>/,
        `<meta property="og:type" content="${seo.ogType}" />`
      );
    }

    // 6. Reemplazar Twitter Card
    pageHtml = pageHtml.replace(
      /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/,
      `<meta name="twitter:title" content="${escapeHtml(seo.twitterTitle || seo.ogTitle)}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/,
      `<meta name="twitter:description" content="${escapeHtml(seo.twitterDescription || seo.ogDescription)}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/,
      `<meta name="twitter:image" content="${seo.ogImage}" />`
    );

    // 7. Reemplazar Schema.org JSON-LD
    const jsonLdString = JSON.stringify(seo.schemaJsonLd, null, 2);
    pageHtml = pageHtml.replace(
      /<script(?:\s+id="unified-route-jsonld")?\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script id="unified-route-jsonld" type="application/ld+json">\n${jsonLdString}\n    </script>`
    );

    // Guardar archivo HTML en disco
    if (route === '/') {
      fs.writeFileSync(path.resolve(distDir, 'index.html'), pageHtml, 'utf-8');
    } else {
      const clean = route.replace(/^\//, '');
      const routeSubDir = path.resolve(distDir, clean);
      if (!fs.existsSync(routeSubDir)) {
        fs.mkdirSync(routeSubDir, { recursive: true });
      }
      // Generar tanto clean/index.html como clean.html para compatibilidad total con Vercel
      fs.writeFileSync(path.resolve(routeSubDir, 'index.html'), pageHtml, 'utf-8');
      const cleanHtmlPath = path.resolve(distDir, `${clean}.html`);
      fs.mkdirSync(path.dirname(cleanHtmlPath), { recursive: true });
      fs.writeFileSync(cleanHtmlPath, pageHtml, 'utf-8');
    }
    processedCount++;
  }

  // 3b. Generar página estática 404.html para respuestas HTTP 404 reales en Vercel
  const notFoundAppHtml = render('/404');
  let notFoundHtml = rawTemplate;
  notFoundHtml = notFoundHtml.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root">${notFoundAppHtml}</div>`
  );
  notFoundHtml = notFoundHtml.replace(
    /<title>.*?<\/title>/,
    '<title>Página no encontrada (404) | Victoria Maciass</title>'
  );
  notFoundHtml = notFoundHtml.replace(
    /<meta\s+name="description"\s+content=".*?"\s*\/?>/,
    '<meta name="description" content="La página solicitada no está disponible. Explora el catálogo de libros y guías prácticas de Victoria Maciass o utiliza el buscador." />'
  );
  notFoundHtml = notFoundHtml.replace(
    /<meta\s+name="robots"\s+content=".*?"\s*\/?>/,
    '<meta name="robots" content="noindex, nofollow" />'
  );
  notFoundHtml = notFoundHtml.replace(/\s*<meta\s+name="keywords"\s+content=".*?"\s*\/?>\r?\n?/, '\n');
  notFoundHtml = notFoundHtml.replace(/\s*<link\s+rel="canonical"\s+href=".*?"\s*\/?>\r?\n?/, '\n');
  notFoundHtml = notFoundHtml.replace(
    /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/,
    '<meta property="og:title" content="Página no encontrada (404) | Victoria Maciass" />'
  );
  notFoundHtml = notFoundHtml.replace(
    /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/,
    '<meta property="og:description" content="La dirección buscada no existe o no está disponible. Descubre otras publicaciones en el catálogo de Victoria Maciass." />'
  );
  notFoundHtml = notFoundHtml.replace(/\s*<meta\s+property="og:url"\s+content=".*?"\s*\/?>\r?\n?/, '\n');
  notFoundHtml = notFoundHtml.replace(
    /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/,
    '<meta name="twitter:title" content="Página no encontrada (404) | Victoria Maciass" />'
  );
  notFoundHtml = notFoundHtml.replace(
    /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/,
    '<meta name="twitter:description" content="La dirección buscada no existe o no está disponible. Descubre otras publicaciones en el catálogo de Victoria Maciass." />'
  );
  notFoundHtml = notFoundHtml.replace(/\s*<!--\s*Schema\.org[\s\S]*?<\/script>\r?\n?/, '\n');
  fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf-8');

  // 3c. Generar automáticamente sitemap.xml a partir de la fuente única de rutas públicas válidas
  const publicDir = path.resolve(rootDir, 'public');
  const seenCanonicals = new Set<string>();
  const validSitemapUrls: string[] = [];

  for (const route of routes) {
    if (route === '/404') continue;
    // Exclusión explícita de las cuatro páginas legales del sitemap XML
    if (excludedLegalRoutes.has(route)) continue;
    const seo = getSeoForRoute(route);
    if (!seo || !seo.canonical) continue;
    if (!seo.canonical.startsWith('https://victoriamaciass.vercel.app/')) continue;
    if (seo.canonical.includes('?') || seo.canonical.includes('#')) continue;

    const generatedFilePath = route === '/'
      ? path.resolve(distDir, 'index.html')
      : path.resolve(distDir, route.replace(/^\//, ''), 'index.html');
    if (!fs.existsSync(generatedFilePath)) continue;

    const generatedHtml = fs.readFileSync(generatedFilePath, 'utf-8');
    if (
      generatedHtml.includes('<meta name="robots" content="noindex') ||
      generatedHtml.includes('Esta página no está disponible')
    ) {
      continue;
    }

    if (!seenCanonicals.has(seo.canonical)) {
      seenCanonicals.add(seo.canonical);
      validSitemapUrls.push(seo.canonical);
    }
  }

  const sitemapEntries = validSitemapUrls
    .map((loc) => `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n  </url>`)
    .join('\n');
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;

  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  if (fs.existsSync(publicDir)) {
    fs.writeFileSync(path.resolve(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  }

  // 4. Limpiar directorio temporal dist-ssr
  if (fs.existsSync(distSsrDir)) {
    fs.rmSync(distSsrDir, { recursive: true, force: true });
  }

  console.log(`✅ ${processedCount} archivos HTML generados con éxito en dist/ (más dist/404.html y sitemap.xml con ${validSitemapUrls.length} URLs).`);

  // 5. VERIFICACIÓN AUTOMATIZADA COMPLETA DE TODAS LAS RUTAS Y DEL SITEMAP
  const expectedSitemapRoutes = routes.filter((r) => {
    if (excludedLegalRoutes.has(r)) return false;
    const seo = getSeoForRoute(r);
    if (!seo || seo.robots?.includes('noindex')) return false;
    return true;
  });
  console.log(`\n🔍 Ejecutando verificación automática de calidad y SEO (${routes.length} HTML públicos y ${expectedSitemapRoutes.length} URLs en sitemap.xml)...`);
  let failedChecks = 0;

  // Verificación específica de dist/404.html
  const notFoundPath = path.resolve(distDir, '404.html');
  if (!fs.existsSync(notFoundPath)) {
    console.error('❌ ERROR: No se generó dist/404.html');
    failedChecks++;
  } else {
    const nfContent = fs.readFileSync(notFoundPath, 'utf-8');
    if (
      !nfContent.includes('Esta página no está disponible') ||
      !nfContent.includes('noindex') ||
      nfContent.includes('<link rel="canonical"')
    ) {
      console.error('❌ ERROR: dist/404.html no cumple los requisitos de contenido, noindex o ausencia de canonical');
      failedChecks++;
    }
  }

  // Verificación específica de dist/sitemap.xml y dist/robots.txt
  const distSitemapPath = path.resolve(distDir, 'sitemap.xml');
  if (!fs.existsSync(distSitemapPath)) {
    console.error('❌ ERROR: No se generó dist/sitemap.xml');
    failedChecks++;
  } else {
    const smContent = fs.readFileSync(distSitemapPath, 'utf-8');
    const locMatches = [...smContent.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    const uniqueLocs = new Set(locMatches);
    const hasExcludedLegalInSitemap = [...excludedLegalRoutes].some((legalRoute) =>
      uniqueLocs.has(`https://victoriamaciass.vercel.app${legalRoute}`)
    );
    if (
      !smContent.startsWith('<?xml version="1.0" encoding="UTF-8"?>') ||
      !smContent.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">') ||
      !smContent.includes('</urlset>') ||
      smContent.includes('<changefreq>') ||
      smContent.includes('<priority>') ||
      smContent.includes('<lastmod>') ||
      hasExcludedLegalInSitemap ||
      locMatches.length !== expectedSitemapRoutes.length ||
      uniqueLocs.size !== locMatches.length ||
      locMatches.some((u) => !u.startsWith('https://victoriamaciass.vercel.app/') || u.includes('404') || u.includes('?') || u.includes('#'))
    ) {
      console.error('❌ ERROR: dist/sitemap.xml no cumple la validación estructural, de exclusión legal o de URLs canónicas únicas');
      failedChecks++;
    }
  }

  const distRobotsPath = path.resolve(distDir, 'robots.txt');
  if (!fs.existsSync(distRobotsPath)) {
    console.error('❌ ERROR: No se encontró dist/robots.txt');
    failedChecks++;
  } else {
    const robotsContent = fs.readFileSync(distRobotsPath, 'utf-8');
    const blocksLegalRoute = [...excludedLegalRoutes].some((legalRoute) =>
      robotsContent.includes(`Disallow: ${legalRoute}`)
    );
    if (
      !robotsContent.includes('Allow: /') ||
      blocksLegalRoute ||
      !robotsContent.includes('Sitemap: https://victoriamaciass.vercel.app/sitemap.xml')
    ) {
      console.error('❌ ERROR: dist/robots.txt no conserva Allow: /, bloquea rutas legales o no referencia https://victoriamaciass.vercel.app/sitemap.xml');
      failedChecks++;
    }
  }

  for (const route of routes) {
    const seo = getSeoForRoute(route)!;
    const filePath = route === '/'
      ? path.resolve(distDir, 'index.html')
      : path.resolve(distDir, route.replace(/^\//, ''), 'index.html');

    if (route !== '/') {
      const cleanFile = path.resolve(distDir, `${route.replace(/^\//, '')}.html`);
      if (!fs.existsSync(cleanFile)) {
        console.error(`❌ ERROR: Archivo .html no generado para ${route} en ${cleanFile}`);
        failedChecks++;
      }
    }

    if (!fs.existsSync(filePath)) {
      console.error(`❌ ERROR: Archivo no generado para ${route} en ${filePath}`);
      failedChecks++;
      continue;
    }

    const content = fs.readFileSync(filePath, 'utf-8');

    // A. Tamaño de archivo
    if (content.length < 2000) {
      console.error(`❌ ERROR: Archivo para ${route} es demasiado pequeño (${content.length} bytes).`);
      failedChecks++;
    }

    // B. Title específico
    if (!content.includes(`<title>${escapeHtml(seo.title)}</title>`)) {
      console.error(`❌ ERROR: Title incorrecto en ${route}`);
      failedChecks++;
    }

    // C. Canonical exacto
    if (!content.includes(`<link rel="canonical" href="${seo.canonical}" />`)) {
      console.error(`❌ ERROR: Canonical incorrecto en ${route}. Esperado: ${seo.canonical}`);
      failedChecks++;
    }

    // D. Verificar que no contenga el canonical de la Home por error si no es la Home
    if (route !== '/' && content.includes('<link rel="canonical" href="https://victoriamaciass.vercel.app/" />')) {
      console.error(`❌ ERROR: ${route} contiene el canonical de la Home.`);
      failedChecks++;
    }

    // E. H1 presente en el HTML
    if (!content.includes('<h1')) {
      console.error(`❌ ERROR: No se encontró etiqueta <h1> en el HTML inicial de ${route}`);
      failedChecks++;
    }

    // F. JSON-LD presente y válido
    if (!content.includes('type="application/ld+json"')) {
      console.error(`❌ ERROR: No se encontró script JSON-LD en ${route}`);
      failedChecks++;
    }

    // F2. Botón CTA "Comprar ahora" y ancla "opciones-compra" en las 40 fichas individuales
    const categoryRoutes = ['/cocina', '/mascotas', '/mente-emociones', '/crecimiento-personal', '/cuerpo-salud', '/manos-misterio'];
    const legalRoutes = ['/politica-privacidad', '/politica-cookies', '/terminos-condiciones', '/aviso-legal'];
    if (route !== '/' && route !== '/sobre-la-autora' && !categoryRoutes.includes(route) && !legalRoutes.includes(route) && !route.startsWith('/blog')) {
      if (!content.includes('Comprar ahora')) {
        console.error(`❌ ERROR: No se encontró el botón "Comprar ahora" en la ficha ${route}`);
        failedChecks++;
      }
      if (!content.includes('id="opciones-compra"')) {
        console.error(`❌ ERROR: No se encontró el contenedor id="opciones-compra" en la ficha ${route}`);
        failedChecks++;
      }
      if (!content.includes('href="#opciones-compra"')) {
        console.error(`❌ ERROR: No se encontró el enlace href="#opciones-compra" en la ficha ${route}`);
        failedChecks++;
      }
    }

    // F3. Botón flotante "Volver arriba" presente en todas las rutas públicas
    if (!content.includes('aria-label="Volver al inicio de la página"')) {
      console.error(`❌ ERROR: No se encontró el botón flotante "Volver arriba" en la ruta ${route}`);
      failedChecks++;
    }

    // F4. Footer global uniforme: sin "Información legal", con logo 64x64, descripción, copyright y los 4 enlaces legales
    if (content.includes('Información legal')) {
      console.error(`❌ ERROR: La ruta ${route} todavía contiene el texto eliminado "Información legal"`);
      failedChecks++;
    }
    const requiredLegalFooterStrings = [
      'icono7-victoriamaciass.jpg',
      'Biblioteca práctica de guías y recetarios',
      'Todos los derechos reservados.',
      'href="/sobre-la-autora"',
      'href="/politica-privacidad"',
      'href="/politica-cookies"',
      'href="/terminos-condiciones"',
      'href="/aviso-legal"',
    ];
    for (const legalStr of requiredLegalFooterStrings) {
      if (!content.includes(legalStr)) {
        console.error(`❌ ERROR: La ruta ${route} no incluye "${legalStr}" en el footer`);
        failedChecks++;
      }
    }

    // F5. Comprobación específica de las cuatro páginas legales y de indexabilidad diferenciada
    if (legalRoutes.includes(route)) {
      if (!content.includes('<meta name="robots" content="noindex, follow" />')) {
        console.error(`❌ ERROR: La página legal ${route} no incluye <meta name="robots" content="noindex, follow" />`);
        failedChecks++;
      }
      if (!content.includes('17 de noviembre de 2026') || !content.includes('custoni12@gmail.com')) {
        console.error(`❌ ERROR: La página legal ${route} carece de la fecha o correo de contacto requerido`);
        failedChecks++;
      }
      if (
        (route === '/politica-privacidad' || route === '/politica-cookies') &&
        (!content.includes('href="https://policies.google.com/privacy"') ||
          !content.includes('href="https://policies.google.com/technologies/cookies"'))
      ) {
        console.error(`❌ ERROR: La página legal ${route} tiene enlaces incompletos a políticas de Google`);
        failedChecks++;
      }
      if (content.includes('<meta name="keywords"')) {
        console.error(`❌ ERROR: La página legal ${route} no debe heredar <meta name="keywords"> de la Home`);
        failedChecks++;
      }
    } else if (route.startsWith('/blog')) {
      const expectedRobots = seo.robots || 'index, follow';
      if (!content.includes(`<meta name="robots" content="${expectedRobots}" />`)) {
        console.error(`❌ ERROR: La ruta de blog ${route} no incluye <meta name="robots" content="${expectedRobots}" />`);
        failedChecks++;
      }
      if (!seo.keywords && content.includes('<meta name="keywords"')) {
        console.error(`❌ ERROR: La ruta de blog ${route} no debe heredar <meta name="keywords"> de la Home`);
        failedChecks++;
      }
    } else {
      if (!content.includes('<meta name="robots" content="index, follow" />') || content.includes('noindex')) {
        console.error(`❌ ERROR: La página indexable ${route} no conserva <meta name="robots" content="index, follow" />`);
        failedChecks++;
      }
    }

    // F6. Comprobación específica para /sobre-la-autora
    if (route === '/sobre-la-autora') {
      const requiredAboutStrings = [
        'Victoria Maciass | Autora y biblioteca de libros',
        'Una mente curiosa, muchos intereses y una misma pasión por aprender.',
        '¿Qué tienen en común todos mis libros?',
        'Un universo de libros para diferentes intereses.',
        'Libros para aprender, descubrir y poner en práctica.',
        'Más lecturas de la biblioteca',
        'Siempre hay algo nuevo por descubrir.',
        'Explorar todos los libros',
        'Entrar en la biblioteca',
        'id="portada-libros"',
        'id="universo-editorial"',
        'id="articulos-categorias"',
        'id="seleccion-libros"',
        'https://victoriamaciass.vercel.app/sobre-la-autora',
        'ProfilePage',
      ];
      for (const str of requiredAboutStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /sobre-la-autora no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }

      const heroBooksMatch = content.match(/<div[^>]*id="portada-libros"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/);
      const universeMatch = content.match(/<section[^>]*id="universo-editorial"[\s\S]*?<\/section>/);
      const blogMatch = content.match(/<section[^>]*id="articulos-categorias"[\s\S]*?<\/section>/);
      const discoverMatch = content.match(/<section[^>]*id="seleccion-libros"[\s\S]*?<\/section>/);

      const extractSlugs = (htmlBlock: string) =>
        [...new Set([...htmlBlock.matchAll(/<article[\s\S]*?href="\/([^"#]+)"/g)].map((m) => m[1]))];
      const extractLinks = (htmlBlock: string) =>
        [...new Set([...htmlBlock.matchAll(/href="(\/[^"#]+)"/g)].map((m) => m[1]))];

      const heroLinks = heroBooksMatch ? extractLinks(heroBooksMatch[0]).filter((l) => !l.startsWith('/blog')) : [];
      const universeSlugs = universeMatch ? extractSlugs(universeMatch[0]) : [];
      const blogLinks = blogMatch ? extractLinks(blogMatch[0]) : [];
      const discoverSlugs = discoverMatch ? extractSlugs(discoverMatch[0]) : [];

      if (heroLinks.length < 3 || universeSlugs.length !== 6) {
        console.error(
          `❌ ERROR: /sobre-la-autora bloques 1/3 inválidos (hero: ${heroLinks.length}, universo: ${universeSlugs.length})`
        );
        failedChecks++;
      }
      if (blogLinks.length !== 3 || blogLinks.some((l) => !l.startsWith('/blog/'))) {
        console.error(
          `❌ ERROR: /sobre-la-autora bloque 4 debe contener exclusivamente 3 artículos /blog/..., encontrados: ${blogLinks.join(', ')}`
        );
        failedChecks++;
      }
      if (discoverSlugs.length !== 6) {
        console.error(
          `❌ ERROR: /sobre-la-autora sección unificada «Más lecturas de la biblioteca» inválida (libros: ${discoverSlugs.length})`
        );
        failedChecks++;
      }
      if (
        content.includes('id="tambien-puede-interesarte"') ||
        content.includes('También puede interesarte') ||
        content.includes('Descubre algunos de mis libros')
      ) {
        console.error('❌ ERROR: /sobre-la-autora todavía contiene títulos o IDs de las secciones fusionadas');
        failedChecks++;
      }

      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /sobre-la-autora no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // G. Comprobación exhaustiva específica para /cocina
    if (route === '/cocina') {
      // 18 libros
      const expectedSlugs = [
        'ensaladas-sabores', 'ensaladas-150', 'recetas-bajar-peso', 'recetas-fitness',
        'recetas-quinoa', 'aderezos', 'arte-paella', 'paellas-100', 'arroces-alma',
        'carnes-rojas', 'recetas-pollo', 'sabores-irresistibles', 'recetas-variadas',
        'cocina-deliciosa', 'cocina-espanol', 'freidora-aire', 'galletas-epicas',
        'sistema-inmunologico'
      ];
      for (const s of expectedSlugs) {
        if (!content.includes(`/${s}`)) {
          console.error(`❌ ERROR: /cocina no contiene el enlace al libro /${s}`);
          failedChecks++;
        }
      }

      // 9 secciones editoriales
      const expectedH2Titles = [
        'Libros de cocina y recetas para descubrir nuevos sabores',
        'Libros de recetas saludables y cocina variada',
        'Libros de recetas de ensaladas',
        'Libros de recetas con quinoa',
        'Libros de cocina mediterránea, paellas y arroces',
        'Libros de recetas de carnes y pollo',
        'Libros de recetas para freidora de aire',
        'Libros de recetas de galletas y repostería',
        'Encuentra el recetario que buscas'
      ];
      for (const h2 of expectedH2Titles) {
        if (!content.includes(h2)) {
          console.error(`❌ ERROR: /cocina no contiene la sección editorial H2 "${h2}"`);
          failedChecks++;
        }
      }

      // Verificación de ausencia total de imágenes no autorizadas (unsplash) en /cocina
      if (content.includes('unsplash')) {
        console.error('❌ ERROR: /cocina contiene imágenes no autorizadas (unsplash)');
        failedChecks++;
      }
    }

    // G1. Comprobación específica para /manos-misterio
    if (route === '/manos-misterio') {
      const expectedManosMisterioSlugs = ['velas', 'costura', 'conjuros'];
      for (const s of expectedManosMisterioSlugs) {
        if (!content.includes(`/${s}`)) {
          console.error(`❌ ERROR: /manos-misterio no contiene el enlace al libro /${s}`);
          failedChecks++;
        }
      }

      // Verificación de ausencia total de imágenes no autorizadas (unsplash) en /manos-misterio
      if (content.includes('unsplash')) {
        console.error('❌ ERROR: /manos-misterio contiene imágenes no autorizadas (unsplash)');
        failedChecks++;
      }

      // Verificación de ausencia de enlaces redundantes en las tarjetas de temáticas
      if (content.includes('Ver en catálogo ↓') || content.includes('Ficha del libro')) {
        console.error('❌ ERROR: /manos-misterio contiene enlaces redundantes en la sección de temáticas');
        failedChecks++;
      }
    }

    // G2. Comprobación exhaustiva específica para /gallinas (La Guía De Las Gallinas)
    if (route === '/gallinas') {
      const requiredGallinasStrings = [
        'La Guía De Las Gallinas',
        'Descubre el fascinante mundo de la cría y el cuidado de estas aves y todos sus beneficios',
        'https://www.amazon.com/dp/B0C6PD4NSZ',
        'https://www.amazon.com/dp/B0D78RSW7L',
        'https://www.amazon.com/dp/B0C6P2TZYJ',
        'https://www.amazon.com/dp/B0H764NKTM',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '1-gallinas-libro.jpg',
        'Aprende a conocer el mundo de las gallinas y descubre todo lo que puede ofrecerte su crianza',
        'Un recorrido por los aspectos esenciales de la crianza de gallinas',
        'Gallinas en casa, en el jardín y en espacios reducidos',
        '¿A quién puede interesarle este libro?',
        'Descubre todo lo que hay detrás del mundo de las gallinas',
        'Elige tu edición y comienza a explorar el fascinante mundo de las gallinas.',
        'Portada del libro La Guía De Las Gallinas, de Victoria Maciass',
        'Mascotas',
        '/mascotas',
      ];
      for (const str of requiredGallinasStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /gallinas no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
    }

    // H. Comprobación exhaustiva específica para /gatos (El Arte de Amar a un Gato)
    if (route === '/gatos') {
      const requiredGatosStrings = [
        'El Arte de Amar a un Gato',
        'Una guía práctica, clara y sincera para entender, cuidar y vivir en armonía con tu compañero felino',
        'https://www.amazon.com/dp/B0FPXR3P93',
        'https://www.amazon.com/dp/B0FPXP3D8L',
        'https://www.amazon.com/dp/B0FPTY88GR',
        'https://www.amazon.com/dp/B0DMNC54GK',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '20-gatos-libro.jpg',
        'Comprende a tu gato y descubre una nueva forma de convivir con él',
        'Aprende a comprender el lenguaje y el comportamiento felino',
        'Cuidados, bienestar y convivencia en el hogar',
        'Una relación que evoluciona a lo largo de su vida',
        '¿A quién puede interesarle este libro?',
        'Amar a un gato también significa aprender a comprenderlo',
        'Descubre tu edición y comienza a comprender mejor a tu compañero felino.',
        'Portada del libro El Arte de Amar a un Gato, de Victoria Maciass',
        'Mascotas',
        '/mascotas',
      ];
      for (const str of requiredGatosStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /gatos no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
    }

    // I. Comprobación exhaustiva específica para /perros (Adiestramiento Canino)
    if (route === '/perros') {
      const requiredPerrosStrings = [
        'Adiestramiento Canino',
        'Guía Completa para Entrenar a tu Perro con Éxito. Desarrollando habilidades avanzadas y fortaleciendo el vínculo humano-canino para una convivencia armoniosa y feliz',
        'https://www.amazon.com/dp/B0CYLZ1B3Z',
        'https://www.amazon.com/dp/B0CYLMLX4X',
        'https://www.amazon.com/dp/B0CYK66WSN',
        'https://www.amazon.com/dp/B0H85JBGN9',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '2-perros-libro.jpg',
        'Educar a un perro es mucho más que enseñarle a obedecer: es aprender a comunicarse con él.',
        'Desde las primeras órdenes hasta las habilidades avanzadas',
        'Comprender y abordar los problemas de comportamiento',
        'Entrenamiento avanzado, comunicación y seguridad',
        'Una convivencia que incluye a toda la familia',
        '¿A quién puede interesarle este libro?',
        'Una relación más fuerte empieza por comprenderse',
        'Descubre tu edición y empieza a construir una convivencia más tranquila, segura y satisfactoria junto a tu perro.',
        'Portada del libro Adiestramiento Canino de Victoria Maciass',
        'Mascotas',
        '/mascotas',
      ];
      for (const str of requiredPerrosStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /perros no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
    }

    // J. Comprobación exhaustiva específica para /ansiedad-vida (Una Vida sin Ansiedad ni Ataques de Pánico)
    if (route === '/ansiedad-vida') {
      const requiredAnsiedadStrings = [
        'Una Vida sin Ansiedad ni Ataques de Pánico',
        'Detenga los ataques de Ansiedad de una vez por todas y viva una vida plena',
        'Comprende la ansiedad y los ataques de pánico, reconoce sus desencadenantes y descubre herramientas para afrontar el miedo y recuperar confianza en tu vida cotidiana.',
        'https://www.amazon.com/dp/B08L4FL7NX',
        'https://www.amazon.com/dp/B09S61YNX6',
        'https://www.amazon.com/dp/B076KS2Z5X',
        'https://www.amazon.com/dp/B0FBX8WP6S',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '3-ansiedad1-libro.jpg',
        'Portada del libro Una Vida sin Ansiedad ni Ataques de Pánico de Victoria Maciass',
        'cómo superar la ansiedad y los ataques de pánico',
        'recuperar la tranquilidad emocional',
        'Comprender lo que te ocurre es el primer paso para recuperar la confianza',
        'Comprender la ansiedad y reconocer los ataques de pánico',
        'La terapia cognitivo-conductual y la relación con los pensamientos',
        '¿A quién puede interesarle este libro?',
        'Una lectura para comprender, aprender y recuperar confianza',
        'Nota informativa: este libro tiene una finalidad divulgativa y educativa.',
      ];
      for (const str of requiredAnsiedadStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /ansiedad-vida no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
    }

    // K. Comprobación exhaustiva específica para /ansiedad-liberate (Libérate de la Ansiedad)
    if (route === '/ansiedad-liberate') {
      const requiredLiberateStrings = [
        'Libérate de la Ansiedad',
        'Alimentación, sueño, ejercicio y técnicas de relajación para una mente tranquila',
        'Descubre cómo los hábitos de alimentación, el sueño, el ejercicio y las técnicas de relajación pueden ayudarte a comprender y afrontar la ansiedad desde el cuidado del cuerpo.',
        'cómo reducir la ansiedad de forma natural',
        'rutinas para una mente tranquila',
        'https://www.amazon.com/dp/B0C6BZMH17',
        'https://www.amazon.com/dp/B0D7LXW17T',
        'https://www.amazon.com/dp/B0C66WP2DC',
        'https://www.amazon.com/dp/B0H848HM2L',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '4-ansiedad2-libro.jpg',
        'Portada del libro Libérate de la Ansiedad de Victoria Maciass',
        'Una perspectiva diferente: cuidar el cuerpo para comprender mejor la ansiedad',
        'Alimentación y ansiedad: comprender los hábitos que influyen en el bienestar',
        'El intestino y su relación con el sistema nervioso',
        'Dormir mejor: el papel del descanso en el equilibrio emocional',
        '¿A quién puede interesarle este libro?',
        'Una forma más consciente de cuidar el cuerpo y el bienestar',
        'Nota informativa: este libro tiene una finalidad divulgativa y educativa.',
      ];
      for (const str of requiredLiberateStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /ansiedad-liberate no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
    }

    // L. Comprobación exhaustiva específica para /ansiedad-control (Cómo Controlar La Ansiedad)
    if (route === '/ansiedad-control') {
      const requiredControlStrings = [
        'Cómo Controlar La Ansiedad',
        'Relaciones, propósito y bienestar emocional después de la ansiedad',
        'Aprende a reconstruir tus relaciones después de la ansiedad, comunicar lo que sientes, establecer límites sanos, recuperar la confianza y encontrar un nuevo propósito.',
        'Aprende a reconstruir tus relaciones, recuperar la confianza y encontrar un propósito después de la ansiedad.',
        'Una guía para reconstruir las relaciones, fortalecer la confianza personal y recuperar el propósito después de la ansiedad.',
        'https://www.amazon.com/dp/B0G3H9V83R',
        'https://www.amazon.com/dp/B0G3H2QV91',
        'https://www.amazon.com/dp/B0G3CMY9CR',
        'https://books2read.com/u/49dJXp',
        'https://www.amazon.com/dp/B0FF2SGGMW',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '5-ansiedad3-libro.jpg',
        'books2read_logo.png',
        'Portada del libro Cómo Controlar La Ansiedad de Victoria Maciass',
        'Cómo Controlar La Ansiedad: reconstruir tus relaciones, recuperar la confianza y encontrar un nuevo propósito',
        'Comprender cómo la ansiedad modifica tus relaciones',
        '¿Qué encontrarás en este libro?',
        'La vida continúa, y tú también puedes formar parte de ella',
      ];
      for (const str of requiredControlStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /ansiedad-control no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
    }

    // M. Comprobación exhaustiva específica para /suenos (El Libro de los Sueños)
    if (route === '/suenos') {
      const requiredSuenosStrings = [
        'El Libro de los Sueños',
        'Cuentos clásicos cortos. Que cautivan niños y adultos llevándolos a mundos de fantasía que desatan su imaginación',
        'Descubre 93 cuentos clásicos, fábulas y aventuras para leer en familia, fomentar la imaginación, compartir valores y crear momentos especiales antes de dormir.',
        '93 cuentos clásicos, fábulas y aventuras para compartir en familia, despertar la imaginación y disfrutar de la lectura antes de dormir.',
        'Una colección de 93 cuentos, fábulas y aventuras para imaginar, aprender y compartir momentos de lectura en familia.',
        'https://www.amazon.com/dp/B0C6BWYRPH',
        'https://www.amazon.com/dp/B0FVDNM2V7',
        'https://www.amazon.com/dp/B0C6KS4SP8',
        '9-cuentos-libro.jpg',
        'Portada del libro El Libro de los Sueños de Victoria Maciass',
        'El Libro de los Sueños: cuentos clásicos y aventuras para imaginar, aprender y compartir en familia',
        'Cuentos clásicos que siguen despertando la imaginación',
        '¿Qué encontrarás en El Libro de los Sueños?',
        '¿Qué cuento leemos hoy?',
      ];
      for (const str of requiredSuenosStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /suenos no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
    }

    // N. Comprobación exhaustiva específica para /velas (Cómo hacer velas Artesanales aromáticas)
    if (route === '/velas') {
      const requiredVelasStrings = [
        'Cómo hacer velas Artesanales aromáticas',
        'Guía completa para crear velas perfumadas con aromas y aceites esenciales paso a paso',
        'https://www.amazon.com/dp/B0F3JTB3NL',
        'https://www.amazon.com/dp/B0F3JNF73F',
        'https://www.amazon.com/dp/B0F3G1BK5P',
        'https://play.google.com/store/books/details?id=iCEnEgAAQBAJ',
        'https://play.google.com/store/audiobooks/details?id=AQAAAEDGfDE85M',
        'https://www.amazon.com/dp/B0HVJ3444S',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '17-velas.jpg',
        '¿Alguna vez has soñado con crear tus propias velas aromáticas',
        'Descubre el fascinante mundo de las velas aromáticas hechas a mano',
        'Control total sobre los ingredientes: Usarás ceras naturales',
        'Esta guía está estructurada en 12 capítulos detallados',
        'Manos y misterio',
        '/manos-misterio',
      ];
      for (const str of requiredVelasStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /velas no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
    }

    // O. Comprobación exhaustiva específica para /costura (La costura que querías aprender)
    if (route === '/costura') {
      const requiredCosturaStrings = [
        'La costura que querías aprender',
        'Una guía diferente que te enseña a crear tus propias prendas con las manos y el corazón',
        'https://www.amazon.com/dp/B0HGMQY9BL',
        'https://www.amazon.com/dp/B0HGMS4K1W',
        'https://www.amazon.com/dp/B0HGMNN2P2',
        'https://www.amazon.com/dp/B0HGPDH3D9',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '21-costura-libro.jpg',
        '¿Cuántas veces has pensado: «Ojalá supiera coser»?',
        'La Costura que Querías Aprender nace precisamente para acompañarte en ese primer paso.',
        'Esta no es una enciclopedia de costura llena de términos difíciles',
        'Poco a poco, empezarás a entender el lenguaje de la costura.',
        'También descubrirás algo que muchos manuales de costura olvidan mencionar: los errores forman parte del aprendizaje.',
        'Manos y misterio',
        '/manos-misterio',
      ];
      for (const str of requiredCosturaStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /costura no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
    }

    // P. Comprobación exhaustiva específica para /habitos (Hábitos Transformadores)
    if (route === '/habitos') {
      const requiredHabitosStrings = [
        'Hábitos Transformadores',
        'El camino hacia una vida plena y productiva explorando el poder transformador de nuestras acciones diarias',
        'Descubre cómo crear hábitos saludables, mejorar tu productividad, gestionar el tiempo y construir rutinas para tu crecimiento personal y profesional.',
        'Aprende a identificar tus hábitos, crear rutinas saludables y mejorar tu organización, productividad y crecimiento personal.',
        'Una guía práctica para comprender los hábitos, organizar tus rutinas y avanzar hacia tus objetivos personales y profesionales.',
        'https://www.amazon.com/dp/B0DTYDVX31',
        'https://www.amazon.com/dp/B0G3P9PCJ5',
        'https://www.amazon.com/dp/B0DTV6YKN5',
        'https://books2read.com/u/bOp7v9',
        'https://www.amazon.com/dp/B0HVHXKVHR',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '11--habitos-libro.jpg',
        'books2read_logo.png',
        'Portada del libro Hábitos Transformadores de Victoria Maciass',
        'Hábitos Transformadores: cómo construir rutinas que impulsen tu bienestar, productividad y crecimiento personal',
        'Comprender la ciencia y la psicología de los hábitos',
        '¿Qué encontrarás en este libro?',
        'Una transformación que empieza con las decisiones de cada día',
      ];
      for (const str of requiredHabitosStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /habitos no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
    }

    // Q. Comprobación exhaustiva específica para /motivacion (Motivación y Transformación Positiva)
    if (route === '/motivacion') {
      const requiredMotivacionStrings = [
        'Motivación y Transformación Positiva',
        'Despertando tu poder interior en un viaje de autodescubrimiento y crecimiento personal',
        'Motivación y Transformación Positiva: Crecimiento Personal | Victoria Maciass',
        'Descubre cómo fortalecer tu motivación, definir metas, superar obstáculos y crear hábitos positivos con esta guía de autoconocimiento y crecimiento personal.',
        'Un recorrido por la motivación, el autoconocimiento, los hábitos positivos y las estrategias para impulsar tu crecimiento personal y profesional.',
        'Descubre herramientas para fortalecer tu motivación, superar obstáculos y avanzar en tu transformación personal.',
        'https://victoriamaciass.vercel.app/motivacion',
        'https://www.amazon.com/dp/B0C6VZ76P3',
        'https://www.amazon.com/dp/B0C6VZ7HQG',
        'https://www.amazon.com/dp/B0C734JJDY',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '12--motivacion-libro.jpg',
        'Portada del libro Motivación y Transformación Positiva de Victoria Maciass',
        'Descubre qué te mueve y qué quieres conseguir',
        'Comprende la motivación y aprende a sostenerla',
        'Supera los obstáculos internos que frenan tu avance',
        'Cultiva una mentalidad positiva sin perder de vista la realidad',
        'Visualización, afirmaciones y construcción de hábitos',
        'El entorno también influye en tu transformación',
        'Crecimiento personal, aprendizaje y desarrollo profesional',
        'Aprende de los errores y construye tu propia versión',
        '¿Qué encontrarás en este libro?',
        'Una invitación a comenzar tu propio proceso de cambio',
        'Tu transformación comienza cuando decides participar activamente en ella.',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredMotivacionStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /motivacion no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /motivacion no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // R. Comprobación exhaustiva específica para /mente (Despertando la Mente)
    if (route === '/mente') {
      const requiredMenteStrings = [
        'Despertando la Mente',
        'Guía práctica de meditación para principiantes. Descubre técnicas simples para mejorar tu bienestar mental y emocional',
        'Despertando la Mente: Meditación para Principiantes | Victoria Maciass',
        'Aprende meditación desde cero con ejercicios de respiración, mindfulness, meditación guiada y atención plena para integrar la práctica en tu vida diaria.',
        'Despertando la Mente | Guía Práctica de Meditación para Principiantes',
        'Descubre la meditación de la respiración, mindfulness, escáner corporal y ejercicios prácticos para incorporar la atención plena a tu vida cotidiana.',
        'Despertando la Mente: Meditación para Principiantes',
        'Una guía práctica para comenzar a meditar, explorar distintas técnicas y desarrollar una práctica consciente en tu día a día.',
        'https://victoriamaciass.vercel.app/mente',
        'https://www.amazon.com/dp/B0CDFKZ4HQ',
        'https://www.amazon.com/dp/B0CDF7YD17',
        'https://www.amazon.com/dp/B0CDF6CK3F',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '10-meditacion1-libro.jpg',
        'Portada del libro Despertando la Mente de Victoria Maciass',
        'Comprende qué es la meditación y por qué puede ayudarte',
        'Prepara tu espacio y tu primera práctica',
        'Aprende a meditar con la respiración',
        'Explora mindfulness, escáner corporal y meditación guiada',
        'Lleva la meditación más allá del cojín',
        'Aprende a convivir con los pensamientos y las distracciones',
        'Meditación y emociones: desarrolla una relación más compasiva contigo mismo',
        'Construye el hábito de meditar sin abandonar',
        'Integra la atención plena en tus relaciones y actividades',
        'Profundiza en tu camino y desarrolla una práctica personal',
        '¿Qué encontrarás en Despertando la Mente?',
        'Empieza con unos minutos y descubre lo que puedes aprender',
        'Despertar la mente empieza por aprender a estar presente.',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredMenteStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /mente no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /mente no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // S. Comprobación exhaustiva específica para /numeros (La Magia de los Números)
    if (route === '/numeros') {
      const requiredNumerosStrings = [
        'La Magia de los Números',
        'Desbloquea los secretos del universo, revela tu destino y empodérate a través del poder transformador de los números.',
        'La Magia de los Números: Guía de Numerología y Autoconocimiento | Victoria Maciass',
        'Descubre la numerología, calcula tu mapa personal y explora el significado de los números, los ciclos de vida y su simbolismo para conocerte mejor.',
        'https://victoriamaciass.vercel.app/numeros',
        'https://www.amazon.com/dp/B0CCCVZ7NQ',
        'https://www.amazon.com/dp/B0CCCMZW7H',
        'https://www.amazon.com/dp/B0CCK7SRJZ',
        'https://books2read.com/u/47jNGj',
        'https://www.amazon.com/dp/B0H9V19WN3',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        'https://www.audiobooks.com/audiobook/9798240191435',
        'https://libro.fm/audiobooks/9798240191435',
        'https://books.apple.com/us/audiobook/id6793458013',
        'https://open.spotify.com/show/1hMMThVF0LT44e49u5LLwp',
        '13-numerologia-libro.jpg',
        'books2read_logo.png',
        'Portada del libro La Magia de los Números de Victoria Maciass',
        'Descubre tu mapa numerológico personal',
        'El significado de los números del 1 al 9 y los números maestros',
        'Propósito, relaciones y vocación: interpreta tu mapa en distintos ámbitos',
        'Ciclos numerológicos y momentos de cambio',
        'Lleva el simbolismo de los números a tu vida cotidiana',
        'Bienestar integral, responsabilidad y límites de la numerología',
        'Una guía para reflexionar, aprender y evolucionar',
        '¿Para quién es este libro?',
        'Empieza a descubrir el lenguaje simbólico de los números',
        'Tu historia no está escrita por los números: eres tú quien puede utilizarlos como una invitación para conocerse mejor y elegir cómo avanzar.',
        'Pulsa el botón «Comprar ahora» para consultar las ediciones disponibles y elegir la que prefieras.',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredNumerosStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /numeros no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /numeros no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // T. Comprobación exhaustiva específica para /varices (Método Varices)
    if (route === '/varices') {
      const requiredVaricesStrings = [
        'Método Varices',
        'El camino hacia unas piernas saludables y radiantes revelado ¡descubre los secretos para recuperar tu confianza y bienestar!',
        'Método Varices: Guía sobre Prevención, Tratamientos y Salud Venosa | Victoria Maciass',
        'Conoce las varices, sus factores de riesgo, prevención y opciones de tratamiento. Una guía sobre salud venosa, cuidados y bienestar de las piernas.',
        'https://victoriamaciass.vercel.app/varices',
        'https://www.amazon.com/dp/B0D7PV1BY8',
        'https://www.amazon.com/dp/B0FR8YD5H7',
        'https://www.amazon.com/dp/B0D57YMQRH',
        'https://play.google.com/store/books/details?id=TYImEgAAQBAJ',
        'https://play.google.com/store/audiobooks/details?id=AQAAAEDGvDz86M',
        'https://www.amazon.com/dp/B0HCW2VDXY',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '6-varices-libro.jpg',
        'google_play_ebook.png',
        'google_play_audiolibro.png',
        'Portada del libro Método Varices de Victoria Maciass',
        'Comprende qué son las varices y por qué aparecen',
        'Descubre cómo funciona el sistema venoso',
        'Diagnóstico: conoce las formas de evaluar las varices',
        'Prevención y factores de riesgo: hábitos que merecen atención',
        'Tratamientos conservadores: conoce las distintas alternativas',
        'Tratamientos médicos: procedimientos y opciones disponibles',
        'Terapias complementarias: información para evaluar con criterio',
        'Recuperación y cuidados después de un tratamiento',
        'Mitos, autoestima y bienestar emocional',
        'Situaciones especiales: embarazo, edad y actividad física',
        'Nutrición y salud venosa',
        'Un plan de acción para cuidar tus piernas a largo plazo',
        '¿Para quién es Método Varices?',
        'Da un paso hacia un mayor conocimiento de tu salud venosa',
        'Pulsa el botón «Comprar ahora» para acceder a las opciones de compra y elegir el formato que prefieras.',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredVaricesStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /varices no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /varices no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // U. Comprobación exhaustiva específica para /sudoracion (Sudoración Excesiva)
    if (route === '/sudoracion') {
      const requiredSudoracionStrings = [
        'Sudoración Excesiva',
        'Como controlar el sudor excesivo y la transpiración, estrategias poderosas para controlar la hiperhidrosis y recuperar el control de tu vida.',
        'Sudoración Excesiva: Guía para Comprender y Controlar la Hiperhidrosis | Victoria Maciass',
        'Conoce las causas de la hiperhidrosis, sus tratamientos, cuidados diarios y estrategias para afrontar la sudoración excesiva y mejorar tu bienestar.',
        'https://victoriamaciass.vercel.app/sudoracion',
        'https://www.amazon.com/dp/B0D7V8H124',
        'https://www.amazon.com/dp/B0H882TL5R',
        'https://www.amazon.com/dp/B0D7TPSLH6',
        'https://www.amazon.com/dp/B0H843PW46',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '7-sudor-libro.jpg',
        'Portada del libro Sudoración Excesiva de Victoria Maciass',
        'Comprende qué es la hiperhidrosis y por qué sudamos',
        'Factores que pueden contribuir a la sudoración excesiva',
        'El impacto emocional y social de vivir con hiperhidrosis',
        'Diagnóstico: conoce los pasos para evaluar la hiperhidrosis',
        'Tratamientos médicos para controlar la hiperhidrosis',
        'Terapias complementarias: una mirada informada',
        'Consejos prácticos para manejar el sudor en la vida diaria',
        'Cuidado de la piel y prevención de olores',
        'Técnicas de relajación y manejo del estrés',
        'Alimentación, hidratación y sudoración',
        'Ejercicio físico: mitos y realidades',
        'Historias, apoyo y una vida más allá de la hiperhidrosis',
        '¿Para quién es este libro?',
        'Recupera la confianza a través del conocimiento',
        'Pulsa el botón «Comprar ahora» para acceder a las opciones de compra y elegir el formato que prefieras.',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredSudoracionStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /sudoracion no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /sudoracion no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // V. Comprobación exhaustiva específica para /celulitis (Celulitis Bajo Control)
    if (route === '/celulitis') {
      const requiredCelulitisStrings = [
        'Celulitis Bajo Control',
        'La guía definitiva para entender la celulitis con estrategias de prevención, métodos de eliminación y tratamientos naturales',
        'Celulitis Bajo Control: Guía para Comprender y Cuidar la Piel | Victoria Maciass',
        'Comprende las causas de la celulitis y descubre estrategias de alimentación, ejercicio, hidratación y cuidados de la piel para mejorar su apariencia.',
        'https://victoriamaciass.vercel.app/celulitis',
        'https://www.amazon.com/dp/B0D8HW7376',
        'https://www.amazon.com/dp/B0H6QLRM56',
        'https://www.amazon.com/dp/B0D8HBZ5CL',
        'https://play.google.com/store/books/details?id=IoEmEgAAQBAJ',
        'https://play.google.com/store/audiobooks/details?id=AQAAAEDGvAz82M',
        'https://www.amazon.com/dp/B0H6R2LQ67',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '8-celulitis-libro.jpg',
        'Portada del libro Celulitis Bajo Control de Victoria Maciass',
        'La celulitis, conocida popularmente como piel de naranja',
        'Cuidar la piel no debería convertirse en una fuente de presión',
        'descubre una forma más consciente y equilibrada de cuidar tu bienestar.',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredCelulitisStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /celulitis no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /celulitis no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // W. Comprobación exhaustiva específica para /metabolismo (Domina tu Metabolismo)
    if (route === '/metabolismo') {
      const requiredMetabolismoStrings = [
        'Domina tu Metabolismo',
        'Rompe con el metabolismo lento, acelera tu quema de calorías y logra un peso saludable para siempre',
        'Domina tu Metabolismo: Alimentación, Energía y Peso Saludable | Victoria Maciass',
        'Comprende cómo funciona el metabolismo y descubre cómo influyen la alimentación, el ejercicio, las hormonas, el sueño y los hábitos en el gasto energético.',
        'https://victoriamaciass.vercel.app/metabolismo',
        'https://www.amazon.com/dp/B0C6BR49GW',
        'https://www.amazon.com/dp/B0D6YCT1TF',
        'https://www.amazon.com/dp/B0C6J65GBD',
        'https://www.amazon.com/dp/B0FCPYFTRN',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '14-metabolismo-libro.jpg',
        'Portada del libro Domina tu Metabolismo de Victoria Maciass',
        '¿Sientes que haces esfuerzos para cuidar tu alimentación, controlar las cantidades o mantenerte activo',
        'El cambio sostenible no empieza con otra solución extrema.',
        'tu actividad física y tu bienestar a largo plazo.',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredMetabolismoStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /metabolismo no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /metabolismo no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // X. Comprobación exhaustiva específica para /desintoxica (Desintoxica tu cuerpo y mente)
    if (route === '/desintoxica') {
      const requiredDesintoxicaStrings = [
        'Desintoxica tu cuerpo y mente',
        'Guía para eliminar toxinas, recuperar energía y sentirte mejor',
        'Desintoxica tu Cuerpo y Mente: Alimentación y Bienestar | Victoria Maciass',
        'Descubre cómo mejorar tu alimentación, hidratación, descanso y bienestar mental con una guía práctica para construir hábitos saludables y sostenibles.',
        'https://victoriamaciass.vercel.app/desintoxica',
        'https://www.amazon.com/dp/B08L7MNXHV',
        'https://www.amazon.com/dp/B09SFFKJXH',
        'https://www.amazon.com/dp/B078J88JW7',
        'https://www.amazon.com/dp/B0HH9PL2QM',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '15-detox1-libro.jpg',
        'Portada del libro Desintoxica tu cuerpo y mente de Victoria Maciass',
        'Comprende qué significa realmente desintoxicar el organismo',
        'Alimentación: una base para recuperar buenos hábitos',
        'La importancia de una hidratación adecuada',
        'Sueño, estrés y bienestar mental',
        'Un programa de 14 días para empezar progresivamente',
        '¿A quién puede interesarle este libro?',
        'Empieza a construir una rutina más equilibrada',
        'Empieza hoy a cuidar tu cuerpo, despejar tu mente y crear hábitos que te ayuden a sentirte mejor a largo plazo.',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredDesintoxicaStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /desintoxica no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /desintoxica no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Y. Comprobación exhaustiva específica para /desintoxicar-peso (Desintoxicar el cuerpo y bajar de peso al mismo tiempo)
    if (route === '/desintoxicar-peso') {
      const requiredDesintoxicarPesoStrings = [
        'Desintoxicar el cuerpo y bajar de peso al mismo tiempo',
        'Plan de acción con recetas, ejercicios y estrategias para resultados reales',
        'Desintoxicar el Cuerpo y Bajar de Peso: Recetas y Ejercicio | Victoria Maciass',
        'Descubre recetas saludables, planes de alimentación, ejercicio e hidratación para mejorar tus hábitos y avanzar hacia un peso saludable de forma sostenible.',
        'https://victoriamaciass.vercel.app/desintoxicar-peso',
        'https://www.amazon.com/dp/B0C6BX58P7',
        'https://www.amazon.com/dp/B0D7TFYQMW',
        'https://www.amazon.com/dp/B0C6H66QFJ',
        'https://www.amazon.com/dp/B0HH7LX1DJ',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '16-detox2-libro.jpg',
        'Portada del libro Desintoxicar el cuerpo y bajar de peso al mismo tiempo de Victoria Maciass',
        'Alimentación consciente: una forma diferente de relacionarte con la comida',
        'Superalimentos: conoce sus propiedades y cómo incorporarlos',
        'Planes de alimentación para organizar tus objetivos',
        'Recetas saludables para llevar las ideas a la cocina',
        'Hidratación: un hábito básico dentro de un estilo de vida saludable',
        'Ejercicio físico: movimiento adaptado a tu vida',
        'Cambios sostenibles en lugar de soluciones rápidas',
        '¿A quién puede interesarle este libro?',
        'Un punto de partida para tomar mejores decisiones',
        'Empieza a construir hábitos que tengan sentido para ti y que puedas mantener más allá de cualquier programa temporal.',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredDesintoxicarPesoStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /desintoxicar-peso no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /desintoxicar-peso no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z. Comprobación exhaustiva específica para /fertilidad (Fertilidad Consciente)
    if (route === '/fertilidad') {
      const requiredFertilidadStrings = [
        'Fertilidad Consciente',
        'Un Camino Natural, Científico y Humano Hacia la Maternidad',
        'Fertilidad Consciente: Guía de Fertilidad Femenina y Masculina | Victoria Maciass',
        'Comprende tu fertilidad, conoce sus factores, mejora tus hábitos y explora opciones médicas y emocionales con una guía clara, humana y basada en evidencia.',
        'https://victoriamaciass.vercel.app/fertilidad',
        'https://www.amazon.com/dp/B0FNKQRJJ1',
        'https://www.amazon.com/dp/B0FNKM1S79',
        'https://www.amazon.com/dp/B0FNJKK1PN',
        'https://play.google.com/store/books/details?id=qiInEgAAQBAJ',
        'https://play.google.com/store/audiobooks/details?id=AQAAAEDGvBz8yM',
        'https://www.amazon.com/dp/B0H9VNR6SN',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '19-embarazo-libro.jpg',
        'Portada del libro Fertilidad Consciente de Victoria Maciass',
        'Comprende tu fertilidad y conoce mejor tu cuerpo',
        'Las causas de infertilidad: información sin alarmismo ni culpabilización',
        'Nutrición y fertilidad: decisiones informadas para cuidar la salud',
        'La salud emocional también forma parte del proceso',
        'Ejercicio, descanso y ritmos circadianos',
        'Medicina tradicional china: una mirada crítica y responsable',
        'La fertilidad masculina también importa',
        'Intimidad y relaciones sin convertir el sexo en una obligación',
        'Tratamientos de reproducción asistida: opciones explicadas sin prejuicios',
        'Casos especiales y un plan personalizado de fertilidad',
        '¿A quién puede interesarle este libro?',
        'Un camino que merece ser vivido con información y respeto',
        'tu camino no tiene por qué estar marcado por la culpa ni por las promesas imposibles.',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredFertilidadStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /fertilidad no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /fertilidad no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z1b. Comprobación exhaustiva específica para /keto (Guía Práctica Keto Paso a Paso)
    if (route === '/keto') {
      const requiredKetoStrings = [
        'Guía Práctica Keto Paso a Paso',
        'Cómo entrar en cetosis, mantenerla y obtener resultados reales',
        'Guía Práctica Keto Paso a Paso: alimentación cetogénica | Victoria Maciass',
        'Comprende la cetosis, conoce los alimentos de la dieta keto y aprende a organizar menús, afrontar dificultades y valorar sus precauciones.',
        'https://victoriamaciass.vercel.app/keto',
        'https://www.amazon.com/dp/B0H6SRJ213',
        'https://www.amazon.com/dp/B0H6SW2J48',
        'https://www.amazon.com/dp/B0H6SMJV7Z',
        'https://www.amazon.com/dp/B0H6RSHG9L',
        'https://play.google.com/store/books/details?id=qHsmEgAAQBAJ',
        'https://play.google.com/store/audiobooks/details?id=AQAAAEDGfFE8hM',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '22-keto-paso-a-paso-600.jpg',
        'Portada del libro Guía Práctica Keto Paso a Paso de Victoria Maciass',
        'Comprender la alimentación cetogénica antes de empezar',
        'Qué ocurre en el organismo cuando cambia la fuente de energía',
        'Elegir los alimentos con criterio',
        'Organizar las comidas para que el método sea práctico',
        'Reconocer los errores y las dificultades habituales',
        'Keto y objetivos de composición corporal',
        'Salud, suplementos y precauciones',
        'Mantener los hábitos más allá de las primeras semanas',
        'Una base para tomar decisiones mejor informadas',
        'Conocer los principios, las posibilidades y las precauciones de la dieta keto es un punto de partida más sensato que adoptar reglas sin comprenderlas.',
        'Cuerpo y salud',
        '/cuerpo-salud',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredKetoStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /keto no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      const ketoOrderUrls = [
        'https://www.amazon.com/dp/B0H6SRJ213',
        'https://www.amazon.com/dp/B0H6SW2J48',
        'https://www.amazon.com/dp/B0H6SMJV7Z',
        'https://www.amazon.com/dp/B0H6RSHG9L',
        'https://play.google.com/store/books/details?id=qHsmEgAAQBAJ',
        'https://play.google.com/store/audiobooks/details?id=AQAAAEDGfFE8hM',
      ];
      let prevIdx = -1;
      for (const u of ketoOrderUrls) {
        const idx = content.indexOf(u);
        if (idx === -1 || idx <= prevIdx) {
          console.error(`❌ ERROR: /keto no respeta el orden esperado de enlaces comerciales en ${u}`);
          failedChecks++;
        }
        prevIdx = idx;
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /keto no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    if (route === '/cuerpo-salud') {
      const requiredCuerpoSaludStrings = [
        '8 publicaciones disponibles',
        'Libros sobre Salud, Bienestar y Cuidado del Cuerpo',
        'Nutrición y dietas',
        'Alimentación cetogénica',
        'Publicaciones sobre los fundamentos de la dieta keto, la cetosis nutricional, la selección de alimentos y la planificación de comidas cetogénicas.',
        'Guía Práctica Keto Paso a Paso',
        'Cómo entrar en cetosis, mantenerla y obtener resultados reales',
        'Una guía sobre alimentación cetogénica que explica los fundamentos de la cetosis, la selección de alimentos, la organización de menús y las cuestiones que deben tenerse en cuenta al adoptar este patrón nutricional.',
        '22-keto-paso-a-paso-600.jpg',
        'Libros sobre dieta keto y alimentación cetogénica',
        'La alimentación cetogénica es un patrón nutricional basado en una distribución específica de grasas, proteínas y carbohidratos. Su aplicación requiere conocer los alimentos que forman parte de este enfoque, comprender el proceso de cetosis y organizar las comidas de acuerdo con sus principios. En esta colección encontrarás una publicación dedicada a la dieta keto, con contenidos sobre sus fundamentos, distintas modalidades, planificación alimentaria y aspectos relacionados con su aplicación y sostenibilidad.',
        'Consultar el libro Guía Práctica Keto Paso a Paso',
      ];
      for (const str of requiredCuerpoSaludStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /cuerpo-salud no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }

      const subthemesStart = content.indexOf('Explora los temas de salud y bienestar');
      const catalogStart = content.indexOf('id="catalogo-salud-heading"');
      const subthemesSlice =
        subthemesStart !== -1 && catalogStart !== -1 && catalogStart > subthemesStart
          ? content.slice(subthemesStart, catalogStart)
          : '';

      const subthemeOrder = [
        'Circulación y varices',
        'Sudoración y cuidado corporal',
        'Celulitis y cuidado de la piel',
        'Metabolismo y bienestar',
        'Alimentación cetogénica',
        'Desintoxicación y hábitos saludables',
        'Fertilidad',
      ];
      let prevSubIdx = -1;
      for (const sub of subthemeOrder) {
        const idx = subthemesSlice.indexOf(sub);
        if (idx === -1 || idx <= prevSubIdx) {
          console.error(`❌ ERROR: /cuerpo-salud no respeta el orden esperado de subtemas en "${sub}"`);
          failedChecks++;
        }
        prevSubIdx = idx;
      }

      const seoSectionStart = content.indexOf('Salud y bienestar: libros para conocer mejor el cuerpo');
      const seoSectionSlice = seoSectionStart !== -1 ? content.slice(seoSectionStart) : '';

      const seoSectionOrder = [
        'Libros sobre varices y circulación',
        'Libros sobre sudoración excesiva',
        'Libros sobre celulitis y cuidado corporal',
        'Libros sobre metabolismo y bienestar físico',
        'Libros sobre dieta keto y alimentación cetogénica',
        'Libros sobre desintoxicación y cuidado personal',
        'Libros sobre fertilidad y conocimiento del cuerpo',
      ];
      let prevSeoIdx = -1;
      for (const sec of seoSectionOrder) {
        const idx = seoSectionSlice.indexOf(sec);
        if (idx === -1 || idx <= prevSeoIdx) {
          console.error(`❌ ERROR: /cuerpo-salud no respeta el orden esperado de apartados SEO en "${sec}"`);
          failedChecks++;
        }
        prevSeoIdx = idx;
      }

      const bookCardMatches = content.match(/<article\b/g) ?? [];
      if (bookCardMatches.length !== 8) {
        console.error(`❌ ERROR: /cuerpo-salud debe renderizar exactamente 8 tarjetas de libros (encontradas: ${bookCardMatches.length})`);
        failedChecks++;
      }

      const ketoCardTitleMatches = content.match(/Guía Práctica Keto Paso a Paso<\/a>/g) ?? [];
      if (ketoCardTitleMatches.length !== 1) {
        console.error(`❌ ERROR: /cuerpo-salud debe tener exactamente 1 tarjeta para Guía Práctica Keto Paso a Paso (encontradas: ${ketoCardTitleMatches.length})`);
        failedChecks++;
      }
    }

    // Z2. Comprobación exhaustiva específica para /conjuros (El Arte de los Conjuros Conscientes)
    if (route === '/conjuros') {
      const requiredConjurosStrings = [
        'El Arte de los Conjuros Conscientes',
        'Rituales, conjuros y hechizos reales para el Amor, la Abundancia, la Suerte y la Transformación Personal',
        'El Arte de los Conjuros Conscientes: Rituales y Transformación Personal | Victoria Maciass',
        'Descubre rituales conscientes para cultivar el amor propio, la abundancia, la confianza y la transformación personal mediante intención, simbolismo y acciones reales.',
        'https://victoriamaciass.vercel.app/conjuros',
        'https://www.amazon.com/dp/B0FMFRLC6C',
        'https://www.amazon.com/dp/B0FMDYRKZ3',
        'https://www.amazon.com/dp/B0FM8KT4LL',
        'https://play.google.com/store/books/details?id=3iEnEgAAQBAJ',
        'https://play.google.com/store/audiobooks/details?id=AQAAAEDG_HS8oM',
        'https://www.amazon.com/dp/B0HS8BWD6M',
        'amazon_audible_audiolibro3.png',
        'Audiolibro/Amazon',
        '18-conjuros-libro.jpg',
        'Portada de El Arte de los Conjuros Conscientes, de Victoria Maciass',
        'Descubre una forma diferente de entender la magia y convierte tus intenciones en decisiones que transformen tu vida',
        'La intención: el primer paso para cambiar tu manera de vivir',
        'Amor verdadero: empieza por la relación que construyes contigo',
        'Abundancia y riqueza: cambia tu relación con lo que tienes y con lo que deseas construir',
        'Suerte y sincronicidad: aprende a reconocer oportunidades',
        'Visualización consciente: imagina el futuro y trabaja para acercarte a él',
        'Belleza interior y presencia: reconoce tu propio valor',
        'Protección energética: límites, espacios y bienestar emocional',
        'La Luna, las velas, las hierbas y los cristales: el valor del simbolismo',
        'Sanar el pasado y cerrar ciclos: una oportunidad para escribir una nueva historia',
        'Ética mágica: el verdadero poder también implica responsabilidad',
        'Crea tu propio Libro de Conjuros',
        '¿Para quién es este libro?',
        'Una invitación a vivir con más intención',
        'Elige tu edición y comienza a descubrir una forma más personal, ética y consciente de transformar tus intenciones en acciones.',
        'Manos y misterio',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredConjurosStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /conjuros no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /conjuros no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z3. Comprobación exhaustiva específica para /ensaladas-sabores (Recetas De Ensaladas Con Sabores Deliciosos)
    if (route === '/ensaladas-sabores') {
      const requiredEnsaladasStrings = [
        'Recetas De Ensaladas Con Sabores Deliciosos',
        'Una recopilación de ingredientes frescos y nutritivos que te permitirán disfrutar de combinaciones variadas y sabrosas',
        'Recetas de Ensaladas con Sabores Deliciosos | Victoria Maciass',
        'Aprende a preparar ensaladas con ingredientes frescos, aderezos caseros y técnicas de combinación. Incluye 52 recetas clásicas, creativas y de verduras y frutas.',
        'https://victoriamaciass.vercel.app/ensaladas-sabores',
        'https://www.amazon.com/dp/B0CKQK3LT2',
        'https://www.amazon.com/dp/B0CKR3RT13',
        'https://www.amazon.com/dp/B0C4VS9DX4',
        '1-ensaladas-recetas-libro-600.jpg',
        'Portada de Recetas De Ensaladas Con Sabores Deliciosos, de Victoria Maciass',
        'El arte de preparar ensaladas: ingredientes, técnica y combinación de sabores',
        'Una introducción a la cultura y las posibilidades de las ensaladas',
        'La selección de ingredientes: calidad y diversidad en cada preparación',
        'Herramientas y técnicas para conseguir mejores resultados',
        'Veinte ensaladas clásicas: preparaciones de referencia',
        'Doce propuestas creativas para ocasiones especiales',
        'Veinte ensaladas con verduras y frutas',
        'Una guía para aprender y llevar a la práctica',
        'explorar la cocina de las ensaladas desde sus fundamentos hasta su aplicación práctica.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredEnsaladasStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /ensaladas-sabores no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('Hay un momento en el que comer saludable puede empezar a sentirse como una obligación.')) {
        console.error('❌ ERROR: /ensaladas-sabores todavía contiene texto editorial antiguo');
        failedChecks++;
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /ensaladas-sabores no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z4. Comprobación exhaustiva específica para /ensaladas-150 (+150 Recetas de Ensaladas Refrescantes y Deliciosas)
    if (route === '/ensaladas-150') {
      const requiredEnsaladas150Strings = [
        '+150 Recetas de Ensaladas Refrescantes y Deliciosas',
        'La guía definitiva para disfrutar de comidas frescas y nutritivas que encantan a todos los paladares',
        '+150 Recetas de Ensaladas Refrescantes y Deliciosas | Victoria Maciass',
        'Descubre 156 recetas de ensaladas verdes, vegetales, legumbres, proteínas, frutas e inspiración internacional, con consejos sobre ingredientes y preparación.',
        'https://victoriamaciass.vercel.app/ensaladas-150',
        'https://www.amazon.com/dp/B0D9VCS2MC',
        'https://www.amazon.com/dp/B0D9VMY5XS',
        'https://www.amazon.com/dp/B0C51KR752',
        '2-ensaladas-recetas-libro-600.jpg',
        'Portada de +150 Recetas de Ensaladas Refrescantes y Deliciosas, de Victoria Maciass',
        'Un recorrido gastronómico por el mundo de las ensaladas',
        'Conocer los ingredientes y las técnicas de preparación',
        'Ensaladas verdes y de vegetales: dos grandes familias de la cocina fresca',
        'Granos y legumbres: ingredientes para composiciones más completas',
        'Ensaladas con proteínas: otras formas de combinar los alimentos',
        'Ensaladas de frutas: combinaciones dulces y frescas',
        'Inspiración internacional: 36 recetas de diferentes estilos',
        'Diez propuestas adicionales para seguir explorando',
        'Un recetario para consultar, combinar y adaptar',
        'encontrarás en sus páginas una selección extensa para consultar y llevar a tu propia cocina.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredEnsaladas150Strings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /ensaladas-150 no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('Hay una diferencia importante entre tener unas cuantas recetas guardadas')) {
        console.error('❌ ERROR: /ensaladas-150 todavía contiene texto editorial antiguo');
        failedChecks++;
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /ensaladas-150 no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z5. Comprobación exhaustiva específica para /recetas-bajar-peso (Recetas para Bajar de Peso)
    if (route === '/recetas-bajar-peso') {
      const requiredBajarPesoStrings = [
        'Recetas para Bajar de Peso',
        'Cocina inteligente para conseguir un peso ideal con esta guía completa con menús y recetas bajas en calorías',
        'Recetas para Bajar de Peso: 100 Recetas y Menús | Victoria Maciass',
        'Descubre 100 recetas para bajar de peso, menús organizados, ideas de ingredientes bajos en calorías y consejos de alimentación consciente.',
        'https://victoriamaciass.vercel.app/recetas-bajar-peso',
        'https://www.amazon.com/dp/B0DBVS4VJR',
        'https://www.amazon.com/dp/B0DBVWV4XR',
        'https://www.amazon.com/dp/B081C96SSH',
        '5-recetas-bajar-de-peso-libro-600.jpg',
        'Portada de Recetas para Bajar de Peso, de Victoria Maciass',
        'Una guía de cocina para organizar tus comidas y descubrir nuevas formas de preparar platos equilibrados',
        'Cien recetas para diferentes momentos y preferencias',
        'Menús organizados para facilitar la planificación',
        'Ingredientes que amplían las posibilidades de la cocina',
        'Alimentación consciente: prestar atención a las señales del cuerpo',
        'Un recurso de consulta para la cocina diaria',
        'ofrece un amplio repertorio para llevar a tu cocina y utilizar como referencia en el día a día.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredBajarPesoStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /recetas-bajar-peso no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('Hay un momento —casi siempre silencioso— en el que uno se cansa de empezar de nuevo.')) {
        console.error('❌ ERROR: /recetas-bajar-peso todavía contiene texto editorial antiguo');
        failedChecks++;
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /recetas-bajar-peso no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z6. Comprobación exhaustiva específica para /recetas-fitness (Recetas Fitness)
    if (route === '/recetas-fitness') {
      const requiredFitnessStrings = [
        'Recetas Fitness',
        'Alimentación consciente con sabores irresistibles para un bienestar integral',
        'Recetas Fitness: Alimentación Saludable y Recetas Fáciles | Victoria Maciass',
        'Descubre recetas fitness para desayunos, snacks, almuerzos, cenas y postres. Aprende nutrición básica, planificación de comidas y alimentación para entrenar.',
        'https://victoriamaciass.vercel.app/recetas-fitness',
        'https://www.amazon.com/dp/B0C7TCMRCZ',
        'https://www.amazon.com/dp/B0FW4YZ4YV',
        'https://www.amazon.com/dp/B0C826J3WD',
        '12-fitness-dieta-libro-600.jpg',
        'Portada de Recetas Fitness, de Victoria Maciass',
        'Entender qué hay detrás de una alimentación equilibrada',
        'La organización también forma parte de la cocina',
        'Desayunos para diferentes ritmos y preferencias',
        'Snacks y almuerzos que amplían las posibilidades',
        'Cenas y preparaciones para terminar el día',
        'Batidos, smoothies y postres',
        'Alimentación y actividad física',
        'Ingredientes, adaptaciones y bebidas',
        'Un repertorio para construir una rutina propia',
        'Descubre «Recetas Fitness» de Victoria Maciass y explora nuevas formas de cocinar, combinar ingredientes y organizar tus comidas con variedad.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredFitnessStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /recetas-fitness no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('Comer de forma saludable no debería convertirse en una sucesión de restricciones')) {
        console.error('❌ ERROR: /recetas-fitness todavía contiene texto editorial antiguo');
        failedChecks++;
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /recetas-fitness no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z7. Comprobación exhaustiva específica para /recetas-quinoa (Recetas con Quinoa)
    if (route === '/recetas-quinoa') {
      const requiredQuinoaStrings = [
        'Recetas con Quinoa',
        'Cocina nutritiva, recetas para una alimentación consciente y bienestar desde la primera cucharada',
        'Recetas con Quinoa: 100 Ideas para Desayunos, Comidas y Cenas | Victoria Maciass',
        'Descubre 100 recetas con quinoa para desayunos, almuerzos, cenas, snacks y postres. Explora platos internacionales, opciones veganas e ideas para organizar tus comidas.',
        'https://victoriamaciass.vercel.app/recetas-quinoa',
        'https://www.amazon.com/dp/B0C9S7PKPW',
        'https://www.amazon.com/dp/B0CM3X96ZP',
        'https://www.amazon.com/dp/B0CBY6767Y',
        'https://books2read.com/u/3Gkqpa',
        '13-quinoa-libro-600.jpg',
        'Portada de Recetas con Quinoa, de Victoria Maciass',
        'Conocer el ingrediente antes de llevarlo al plato',
        'Una cocina que acompaña distintos momentos del día',
        'Aprender a combinar, no solamente a sustituir',
        'Planificar las comidas con más variedad',
        'Un repertorio que va más allá de las recetas habituales',
        'El valor de una preparación sencilla y bien organizada',
        'Una propuesta para quienes disfrutan explorando nuevas recetas',
        'Descubre «Recetas con Quinoa» de Victoria Maciass y explora cien recetas y múltiples formas de incorporar este ingrediente a tu cocina cotidiana.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredQuinoaStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /recetas-quinoa no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('Incorporar alimentos saludables a la rutina diaria no debería ser complicado')) {
        console.error('❌ ERROR: /recetas-quinoa todavía contiene texto editorial antiguo');
        failedChecks++;
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /recetas-quinoa no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z8. Comprobación exhaustiva específica para /aderezos (Aderezos para Cocinar)
    if (route === '/aderezos') {
      const requiredAderezosStrings = [
        'Aderezos para Cocinar',
        'Encanta a tus invitados más exigentes con una amplia variedad de recetas probadas, sabrosas e irresistibles.',
        'Aderezos para Cocinar: Salsas Caseras y Recetas para Cada Plato | Victoria Maciass',
        'Descubre recetas de aderezos y salsas caseras para ensaladas, carnes, pescados, verduras, pastas, arroces, sopas y postres.',
        'https://victoriamaciass.vercel.app/aderezos',
        'https://www.amazon.com/dp/B0CFZBYF7H',
        'https://www.amazon.com/dp/B0CFZL3HDY',
        'https://www.amazon.com/dp/B0CFYTDCFQ',
        '17-aderezos-libro-600.jpg',
        'Portada de Aderezos para Cocinar, de Victoria Maciass',
        'Un recorrido por las tradiciones culinarias',
        'Comprender las combinaciones y las técnicas',
        'Una colección de sabores para distintas ocasiones',
        'Cómo acompañar cada tipo de plato',
        'El lado dulce de las salsas',
        'Creatividad, presentación y posibilidades personales',
        'Una guía para ampliar tu repertorio culinario',
        'Descubre «Aderezos para Cocinar» de Victoria Maciass y amplía tus posibilidades en la cocina con una colección de recetas para diferentes platos, preferencias y ocasiones.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredAderezosStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /aderezos no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('Descubre cómo transformar tus platos con el complemento adecuado')) {
        console.error('❌ ERROR: /aderezos conserva texto de la descripción anterior');
        failedChecks++;
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /aderezos no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z9. Comprobación exhaustiva específica para /arte-paella (El Arte de la Paella)
    if (route === '/arte-paella') {
      const requiredPaellaStrings = [
        'El Arte de la Paella',
        'Sabores, Secretos y Pasión en Cada Bocado. Una guía completa y detallada que invita a los amantes de la cocina a adentrarse en el fascinante mundo de la paella.',
        'El Arte de la Paella: Tradición, Recetas y Cultura Gastronómica | Victoria Maciass',
        'Descubre la tradición de la paella, las variedades de arroz, los ingredientes, las recetas valencianas, marineras, vegetarianas y sus versiones internacionales.',
        'https://victoriamaciass.vercel.app/arte-paella',
        'https://www.amazon.com/dp/B0C63YBTCH',
        'https://www.amazon.com/dp/B0CGKVFVFP',
        'https://www.amazon.com/dp/B0C5W5XCTM',
        '8-paella-arte-libro-600.jpg',
        'Portada de El Arte de la Paella, de Victoria Maciass',
        'Mucho más que un plato de arroz',
        'El arroz: un ingrediente con una larga historia',
        'La tradición valenciana y sus distintas interpretaciones',
        'Los ingredientes y su papel en el conjunto',
        'Una preparación que también requiere su espacio',
        'Del mar a la huerta: una variedad de estilos',
        'La paella en diálogo con otras culturas',
        'Una comida completa alrededor de la paella',
        'Una cocina que combina conocimiento y creatividad',
        'Descubre la riqueza gastronómica de la paella',
        'Acércate a la tradición, descubre nuevas combinaciones y disfruta de todo lo que la paella puede reunir alrededor de una mesa.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredPaellaStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /arte-paella no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('Descubre los secretos para preparar una paella con más criterio')) {
        console.error('❌ ERROR: /arte-paella conserva texto de la descripción anterior');
        failedChecks++;
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /arte-paella no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z10. Comprobación exhaustiva específica para /paellas-100 (Más de 100 Recetas de Paellas)
    if (route === '/paellas-100') {
      const requiredPaellas100Strings = [
        'Más de 100 Recetas de Paellas',
        'Descubre la exquisita diversidad de este plato tradicional con una amplia gama de sabores y combinaciones.',
        'Más de 100 Recetas de Paellas: Ideas para Cocinar y Compartir | Victoria Maciass',
        'Descubre más de 100 recetas de paellas y amplía tus ideas para cocinar arroz. Un recetario variado con propuestas tradicionales y creativas.',
        'https://victoriamaciass.vercel.app/paellas-100',
        'https://www.amazon.com/dp/B0C6W2VHBY',
        'https://www.amazon.com/dp/B0C6W5KCLS',
        'https://www.amazon.com/dp/B0C723KYQ5',
        '9-paellas-100-libro-600.jpg',
        'Portada de Más de 100 Recetas de Paellas, de Victoria Maciass',
        'Cuando no quieres cocinar siempre lo mismo',
        'Tener más opciones también cambia la forma de cocinar',
        'De las referencias conocidas a nuevas ideas',
        'Cocinar con atención, no solo seguir instrucciones',
        'Un repertorio que se adapta a diferentes mesas',
        'Una fuente de inspiración para salir de la rutina',
        'Un libro para quienes disfrutan descubriendo',
        'Descubre el libro y encuentra nuevas ideas para tu próxima paella.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredPaellas100Strings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /paellas-100 no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /paellas-100 no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z11. Comprobación exhaustiva específica para /arroces-alma (Arroces con Alma)
    if (route === '/arroces-alma') {
      const requiredArrocesAlmaStrings = [
        'Arroces con Alma',
        'Melosos, Caldosos y Fideuás. Un viaje personal que te conecta y te enseña a cocinar con el corazón. Recetas, trucos y errores que debes evitar. Para cocineros de todas las edades que buscan sabor y conexión.',
        'Arroces con Alma: Recetas Melosas, Caldosos y Fideuás | Victoria Maciass',
        'Descubre más de 40 recetas de arroces melosos, caldosos, fideuás y platos de horno, junto con propuestas internacionales y consejos de cocina.',
        'https://victoriamaciass.vercel.app/arroces-alma',
        'https://www.amazon.com/dp/B0HKWVTKST',
        'https://www.amazon.com/dp/B0HKZ3N1W7',
        'https://www.amazon.com/dp/B0HKW4W9DL',
        '18-arroces-con-alma-libro-600.jpg',
        'Portada de Arroces con Alma, de Victoria Maciass',
        'Un repertorio para descubrir todo lo que puede ofrecer el arroz',
        'Tres maneras de entender la textura',
        'Del mercado a la mesa: elegir con intención',
        'El horno también tiene su lugar',
        'Recetas para compartir y ocasiones que merecen algo especial',
        'Una mirada que cruza fronteras',
        'Aprender a interpretar una preparación',
        'Un libro para ampliar la cocina de casa',
        'Descubre nuevas formas de disfrutar del arroz',
        'Explora sus recetas y encuentra tu próxima propuesta para cocinar y compartir.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredArrocesAlmaStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /arroces-alma no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /arroces-alma no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z12. Comprobación exhaustiva específica para /carnes-rojas (Recetas de Carnes Rojas)
    if (route === '/carnes-rojas') {
      const requiredCarnesRojasStrings = [
        'Recetas de Carnes Rojas',
        'Sabores legendarios y recetas tradicionales que fusionan historia y sabor intenso',
        'Recetas de Carnes Rojas: Cortes, Técnicas y Platos del Mundo | Victoria Maciass',
        'Descubre recetas de carnes rojas, cortes de res y ternera, técnicas de cocción, marinados, asados, guisos y platos de distintas gastronomías.',
        'https://victoriamaciass.vercel.app/carnes-rojas',
        'https://www.amazon.com/dp/B0D9CW7MW3',
        'https://www.amazon.com/dp/B0D9CWN5L3',
        'https://www.amazon.com/dp/B0C5661W72',
        '3-recetas-carne-libro-600.jpg',
        'Portada de Recetas de Carnes Rojas, de Victoria Maciass',
        'Una cocina con carácter: aprende a sacar partido a cada corte',
        'El ingrediente antes que la receta',
        'Entender el efecto de cada método de cocción',
        'El sabor se construye con pequeños detalles',
        'De la parrilla a la mesa: preparaciones para diferentes ocasiones',
        'Un recorrido por distintas cocinas del mundo',
        'Recetas para ampliar el repertorio cotidiano',
        'Una guía para cocinar con más criterio y creatividad',
        'Descubre nuevas formas de preparar carne y encuentra inspiración para tu próxima receta.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredCarnesRojasStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /carnes-rojas no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /carnes-rojas no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z13. Comprobación exhaustiva específica para /sabores-irresistibles (Sabores Irresistibles)
    if (route === '/sabores-irresistibles') {
      const requiredSaboresIrresistiblesStrings = [
        'Sabores Irresistibles',
        'Recetas mágicas para perder peso sin sacrificio. Guía completa con recetas bajas en calorías que te ayudarán a adelgazar sin perder el sabor. Te revelo un enfoque revolucionario para lograr la pérdida de peso sin renunciar al placer de saborear exquisitos platos.',
        'Sabores Irresistibles: 84 Recetas Saludables y Menús Variados | Victoria Maciass',
        'Descubre 84 recetas para desayunos, almuerzos y cenas, con opciones vegetarianas, veganas y platos variados. Incluye nutrición básica y planificación semanal.',
        'https://victoriamaciass.vercel.app/sabores-irresistibles',
        'https://www.amazon.com/dp/B0C5KFWFTR',
        'https://www.amazon.es/dp/B0DC5DH688',
        'https://www.amazon.com/dp/B0C59W6B96',
        '6-sabores-irresistibles-libro-600.jpg',
        'Portada de Sabores Irresistibles, de Victoria Maciass',
        'Una forma diferente de organizar tus comidas',
        'Comprender lo que ponemos en el plato',
        'Desayunos para empezar el día con variedad',
        'Almuerzos que combinan ingredientes y estilos',
        'Más opciones para quienes prefieren una cocina vegetal',
        'Cenas con preparaciones sencillas y variadas',
        'Planificar para cocinar con más tranquilidad',
        'La importancia de prestar atención al momento de comer',
        'Un repertorio para descubrir nuevas combinaciones',
        'Porque disfrutar de lo que comes y prestar atención a tus hábitos pueden formar parte de una misma experiencia.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredSaboresIrresistiblesStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /sabores-irresistibles no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /sabores-irresistibles no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z14. Comprobación exhaustiva específica para /recetas-pollo (Recetas de Pollo)
    if (route === '/recetas-pollo') {
      const requiredRecetasPolloStrings = [
        'Recetas de Pollo',
        'Creativas y originales para salir de la rutina y sorprender el paladar con tus habilidades culinarias',
        'Recetas de Pollo: Ideas Creativas y Preparaciones Variadas | Victoria Maciass',
        'Descubre recetas de pollo tradicionales, al horno y a la parrilla, con marinados, acompañamientos e inspiración de distintas cocinas del mundo.',
        'https://victoriamaciass.vercel.app/recetas-pollo',
        'https://www.amazon.com/dp/B0D91WYNJD',
        'https://www.amazon.com/dp/B0D91YFPQB',
        'https://www.amazon.com/dp/B0C566LRYG',
        '4-recetas-pollo-libro-600.jpg',
        'Portada de Recetas de Pollo, de Victoria Maciass',
        'Mucho más que una receta para cada día',
        'Elegir bien también forma parte de cocinar',
        'Preparación organizada, cocina más segura',
        'Tradiciones gastronómicas que cruzan fronteras',
        'El horno como aliado para crear comidas completas',
        'La parrilla y el placer de cocinar al aire libre',
        'Creatividad sin complicar innecesariamente el menú',
        'Una mirada más amplia sobre el alimento',
        'Un recetario para recuperar la inspiración',
        'Explora nuevas preparaciones, amplía tus recursos culinarios y convierte cada comida en una oportunidad para disfrutar de algo diferente.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredRecetasPolloStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /recetas-pollo no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /recetas-pollo no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z15. Comprobación exhaustiva específica para /recetas-variadas (Recetas Variadas Deliciosas)
    if (route === '/recetas-variadas') {
      const requiredRecetasVariadasStrings = [
        'Recetas Variadas Deliciosas',
        'Una guía de cocina para descubrir nuevas combinaciones, explorar diferentes preparaciones y ampliar tus posibilidades en la mesa.',
        'Recetas Variadas Deliciosas: Más de 170 Recetas | Victoria Maciass',
        'Explora más de 170 recetas de verduras, carnes, pescados, platos vegetarianos, horno, parrilla, cocina internacional, sopas, ensaladas y postres.',
        'https://victoriamaciass.vercel.app/recetas-variadas',
        'https://www.amazon.com/dp/B0C5P9X5B4',
        'https://www.amazon.com/dp/B0C63P71MB',
        'https://www.amazon.com/dp/B0C5NW6M37',
        '7-recetas-variadas-libro-600.jpg',
        'Portada de Recetas Variadas Deliciosas, de Victoria Maciass',
        'Un repertorio de cocina para salir de lo habitual y descubrir nuevas posibilidades',
        'Una cocina que empieza por conocer los ingredientes',
        'Diferentes formas de cocinar, diferentes resultados',
        'Sabores de distintas culturas en tu propia mesa',
        'Opciones vegetarianas, ensaladas y platos para cada temporada',
        'Del desayuno a los postres: más alternativas para organizar las comidas',
        'Planificar, preparar y presentar con más criterio',
        'Una guía para ampliar tu repertorio culinario',
        'Descubre Recetas Variadas Deliciosas y encuentra nuevas ideas para cocinar, combinar ingredientes y disfrutar de una mesa con más variedad.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredRecetasVariadasStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /recetas-variadas no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /recetas-variadas no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z16. Comprobación exhaustiva específica para /cocina-deliciosa (Recetas de Cocina Deliciosa)
    if (route === '/cocina-deliciosa') {
      const requiredCocinaDeliciosaStrings = [
        'Recetas de Cocina Deliciosa',
        'Platos principales, postres, sopas, ensaladas, entrantes y guarniciones para crear menús variados y disfrutar de nuevas combinaciones.',
        'Recetas de Cocina Deliciosa: 75 Recetas para Crear Menús Variados | Victoria Maciass',
        'Descubre 75 recetas de platos principales, postres, sopas, ensaladas, entrantes y guarniciones con ingredientes y preparaciones variadas.',
        'https://victoriamaciass.vercel.app/cocina-deliciosa',
        'https://www.amazon.com/dp/B08LT84PZY',
        'https://www.amazon.com/dp/B0D8YG93VS',
        'https://www.amazon.com/dp/B08LT4LCSZ',
        'https://books2read.com/u/me5yZY',
        '10-recetas-variadas-deliciosas-libro-600.jpg',
        'Portada de Recetas de Cocina Deliciosa, de Victoria Maciass',
        'Un recetario organizado para encontrar inspiración en cada parte del menú',
        'Platos principales: distintas fuentes de sabor para el centro de la mesa',
        'Postres: combinaciones que van más allá de la repostería tradicional',
        'Sopas y ensaladas: dos formas diferentes de combinar ingredientes',
        'Entrantes: pequeñas preparaciones para abrir el menú',
        'Guarniciones: el complemento que también merece atención',
        'Un libro que permite pensar las comidas como un conjunto',
        'Variedad culinaria para distintas ocasiones',
        'Una colección organizada para consultar, elegir y llevar a la mesa recetas diferentes según cada momento y cada ocasión.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredCocinaDeliciosaStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /cocina-deliciosa no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /cocina-deliciosa no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z17. Comprobación exhaustiva específica para /cocina-espanol (Libro De Cocina En Español)
    if (route === '/cocina-espanol') {
      const requiredCocinaEspanolStrings = [
        'Libro De Cocina En Español',
        'Una guía de recetas en español para descubrir preparaciones variadas, conocer diferentes tradiciones culinarias y ampliar tu repertorio en la cocina.',
        'Libro de Cocina en Español: Recetas y Gastronomía | Victoria Maciass',
        'Explora recetas de desayunos, tapas, arroces, sopas, mariscos, carnes, guisos, platos vegetarianos, postres y especialidades regionales españolas.',
        'https://victoriamaciass.vercel.app/cocina-espanol',
        'https://www.amazon.com/dp/B09R3M4SB9',
        'https://www.amazon.com/dp/B0CM3Z54JC',
        'https://www.amazon.com/dp/B09PLJK5B5',
        '11-libro-de-cocina-600.jpg',
        'Portada de Libro De Cocina En Español, de Victoria Maciass',
        'Un recorrido gastronómico desde las primeras comidas hasta los platos de ocasión',
        'Desayunos: una primera oportunidad para variar el menú',
        'Tapas y entrantes: pequeñas porciones con identidad propia',
        'El arroz: un ingrediente con muchas posibilidades',
        'Sopas y cremas: preparaciones para diferentes épocas y ocasiones',
        'Mariscos y carnes: productos diferentes, técnicas y tradiciones',
        'Guisos y estofados: el valor de las cocciones pausadas',
        'Empanadas y pies: masas, rellenos y distintas influencias',
        'Cocina vegetariana: legumbres, granos y vegetales como protagonistas',
        'Postres y dulces: técnicas de repostería y diferentes estilos',
        'Platos típicos de España: una mirada a la diversidad regional',
        'Una guía para consultar, aprender y descubrir nuevas preparaciones',
        'Una guía para explorar sabores, conocer tradiciones y encontrar nuevas ideas para llevar a la mesa.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredCocinaEspanolStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /cocina-espanol no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('books2read.com')) {
        console.error('❌ ERROR: /cocina-espanol no debe incluir enlaces a books2read.com');
        failedChecks++;
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /cocina-espanol no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z18. Comprobación exhaustiva específica para /freidora-aire (Recetas Freidora de Aire)
    if (route === '/freidora-aire') {
      const requiredFreidoraAireStrings = [
        'Recetas Freidora de Aire',
        'Una guía para sacar partido a tu freidora de aire con recetas variadas, técnicas de preparación, cuidados del aparato y propuestas para cada momento.',
        'Recetas Freidora de Aire: 90 Recetas y Guía de Uso | Victoria Maciass',
        'Descubre 90 recetas para freidora de aire: aperitivos, carnes, pescados, verduras, postres, panes y desayunos. Incluye mantenimiento y guía de tiempos.',
        'https://victoriamaciass.vercel.app/freidora-aire',
        'https://www.amazon.com/dp/B0CCZSWBYM',
        'https://www.amazon.com/dp/B0CCZWGCDH',
        'https://www.amazon.com/dp/B0CD4T4JHM',
        'https://books2read.com/u/3RZjaY',
        '14-freidera-recetas-libro-600.jpg',
        'Portada de Recetas Freidora de Aire, de Victoria Maciass',
        'Mucho más que encender el aparato y seleccionar una temperatura',
        'Conocer la freidora antes de empezar a cocinar',
        'Mantenimiento y solución de problemas: una parte esencial del uso diario',
        'Aperitivos y snacks: pequeñas preparaciones para explorar texturas',
        'Pollo y otras aves: distintas preparaciones para la mesa cotidiana',
        'Carnes: cortes, combinaciones y posibilidades de cocción',
        'Pescados y mariscos: ampliar el repertorio más allá de la carne',
        'Verduras y guarniciones con protagonismo propio',
        'Postres: otra faceta de la freidora de aire',
        'Panes, masas y desayunos: nuevas formas de organizar las comidas',
        'Sabores internacionales y platos para ocasiones especiales',
        'Una ayuda práctica para consultar mientras cocinas',
        'y buscan ideas distintas para aprovecharla en desayunos, aperitivos, platos principales, verduras, masas y postres.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredFreidoraAireStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /freidora-aire no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /freidora-aire no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z19. Comprobación exhaustiva específica para /galletas-epicas (Galletas Épicas)
    if (route === '/galletas-epicas') {
      const requiredGalletasEpicasStrings = [
        'Galletas Épicas',
        'Ciencia, Técnica y Alquimia en la Cocina para transformar lo simple en extraordinario',
        'Galletas Épicas: Ciencia, Técnicas y Recetas de Repostería | Victoria Maciass',
        'Explora la ciencia de las galletas, aprende sobre ingredientes, horneado y texturas, y descubre propuestas de sabores, decoración y empaquetado.',
        'https://victoriamaciass.vercel.app/galletas-epicas',
        'https://www.amazon.com/dp/B0CDNNC5DF',
        'https://www.amazon.com/dp/B0CDNJD9T5',
        'https://www.amazon.com/dp/B0CDVCC7NK',
        'https://books2read.com/u/4DGrlP',
        '15-galletas-libro-600.jpg',
        'Portada de Galletas Épicas, de Victoria Maciass',
        'Una mirada completa al universo de la repostería en pequeño formato',
        'Los ingredientes: conocer las piezas que forman una masa',
        'Qué ocurre durante el horneado',
        'La textura como parte de la identidad de cada galleta',
        'Reinventar recetas y construir nuevas combinaciones',
        'Un recorrido internacional a través de los sabores',
        'Contrastes y composiciones: explorar más allá de lo habitual',
        'Alternativas para distintas preferencias alimentarias',
        'Decoración: el acabado también forma parte de la elaboración',
        'Empaquetado y presentación para regalar',
        'Una herramienta de consulta para trabajar con precisión',
        'y descubrir todo lo que puede desarrollarse a partir de una preparación aparentemente sencilla.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredGalletasEpicasStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /galletas-epicas no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /galletas-epicas no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }

    // Z20. Comprobación exhaustiva específica para /sistema-inmunologico (Protege tu Sistema Inmunológico)
    if (route === '/sistema-inmunologico') {
      const requiredSistemaInmunologicoStrings = [
        'Protege tu Sistema Inmunológico',
        'Los secretos para mejorar tu salud inmunológica y promover un bienestar general',
        'Protege tu Sistema Inmunológico: Alimentación y Bienestar | Victoria Maciass',
        'Conoce el sistema inmunológico y explora la relación entre nutrición, descanso, actividad física, suplementos, dieta antiinflamatoria y dieta FODMAP.',
        'https://victoriamaciass.vercel.app/sistema-inmunologico',
        'https://www.amazon.com/dp/B0C9SDGLQX',
        'https://www.amazon.com/dp/B0D8FBGZP9',
        'https://www.amazon.com/dp/B0C9VRVGYT',
        '16-sistema-inmunologico-libro-600.jpg',
        'Portada de Protege tu Sistema Inmunológico, de Victoria Maciass',
        'Comprender las defensas del organismo para tomar decisiones informadas',
        'Cómo funciona el sistema inmunológico',
        'Alimentación: los nutrientes y los hábitos que importan',
        'El estilo de vida y su relación con la salud',
        'Plantas medicinales y suplementos: información y precauciones',
        'Una perspectiva sostenible del cuidado personal',
        'La dieta antiinflamatoria: conceptos y planificación',
        'La dieta FODMAP y la organización de la alimentación',
        'Una visión conjunta para el cuidado del bienestar',
        'que invita a contemplar el cuidado de la salud desde una perspectiva amplia y reflexiva.',
        'Cocina y recetas',
        'Comprar ahora',
        '#opciones-compra',
      ];
      for (const str of requiredSistemaInmunologicoStrings) {
        if (!content.includes(str)) {
          console.error(`❌ ERROR: /sistema-inmunologico no contiene la cadena requerida: "${str}"`);
          failedChecks++;
        }
      }
      if (content.includes('books2read.com')) {
        console.error('❌ ERROR: /sistema-inmunologico no debe incluir enlaces no confirmados');
        failedChecks++;
      }
      if (content.includes('<meta name="keywords"')) {
        console.error('❌ ERROR: /sistema-inmunologico no debe incluir <meta name="keywords">');
        failedChecks++;
      }
    }
  }

  if (failedChecks > 0) {
    throw new Error(`❌ Se detectaron ${failedChecks} fallos en la verificación de las rutas.`);
  }

  console.log(`✨ ¡Verificación exitosa! Las ${routes.length} rutas tienen HTML completo, H1, metadatos y canonicals correctos.\n`);
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
