import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

async function prerender() {
    const templatePath = path.join(distDir, 'index.html');
    const template = fs.readFileSync(templatePath, 'utf-8');

    const serverEntryPath = path.join(ssrDir, 'entry-server.js');
    const { render } = await import(pathToFileURL(serverEntryPath).href);

    // 1. Pre-renderizar la landing principal (/)
    const homeHtml = render('/');
    const fullHomePage = template.replace(
        '<div id="root"></div>',
        `<div id="root" data-prerender-path="/">${homeHtml}</div>`
    );
    fs.writeFileSync(templatePath, fullHomePage, 'utf-8');
    console.log(`✓ Pre-rendered / -> dist/index.html (${fullHomePage.length} bytes)`);

    // 2. Pre-renderizar /gracias con noindex para no indexar la página post-pago
    const graciasHtml = render('/gracias');
    const graciasDir = path.join(distDir, 'gracias');
    fs.mkdirSync(graciasDir, { recursive: true });

    let fullGraciasPage = template
        .replace('<div id="root"></div>', `<div id="root" data-prerender-path="/gracias">${graciasHtml}</div>`)
        .replace(
            '<title>ProfeKarlos | Preuniversitario PAES Competencia Lectora Online 2027</title>',
            '<title>Matrícula Confirmada | ProfeKarlos PAES 2027</title>\n    <meta name="robots" content="noindex, nofollow" />'
        );

    fs.writeFileSync(path.join(graciasDir, 'index.html'), fullGraciasPage, 'utf-8');
    console.log(`✓ Pre-rendered /gracias -> dist/gracias/index.html (${fullGraciasPage.length} bytes)`);

    // 3. Limpiar carpeta temporal de SSR
    fs.rmSync(ssrDir, { recursive: true, force: true });
}

prerender().catch((err) => {
    console.error('Error durante el pre-renderizado estático:', err);
    process.exit(1);
});
