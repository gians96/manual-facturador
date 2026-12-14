#!/usr/bin/env node
// Junta las páginas públicas del manual en dos archivos para el agente de soporte:
//
//   static/llms.txt       índice: título, URL y descripción de cada página (formato llms.txt)
//   static/llms-full.txt  el texto completo de cada página, limpio de MDX, en un solo archivo
//
// Reúne los tres apartados: Facturador (docs/), Loble (loble/) y Pagos y planes (pagos/).
// Lee los metadatos que Docusaurus genera en `.docusaurus/` (permalink exacto, título,
// descripción, borrador), así que se corre DESPUÉS de `bun run build`:
//
//   bun run build && bun run llms        (o, en un paso: bun run build:llms)
//
// Si `build/` existe, copia también ahí los dos archivos, para que el sitio ya construido
// los sirva sin otro build. Deja fuera: borradores (`draft: true`), páginas no listadas,
// archivos que empiezan con `_`, la documentación para desarrolladores (`docs/devs/`) y las
// páginas generadas de la API.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GENERATED = path.join(ROOT, '.docusaurus', 'docusaurus-plugin-content-docs');

const SECTIONS = [
  {plugin: 'default', title: 'Facturador', summary: 'Sistema de facturación electrónica: módulos, configuración, SUNAT y guías.'},
  {plugin: 'loble', title: 'Loble (punto de venta)', summary: 'App de punto de venta para Windows y Android: caja, ventas, sin internet, impresión y tipos de negocio.'},
  {plugin: 'pagos', title: 'Pagos y planes', summary: 'Cómo pagar el plan en NubeTec, estado de cuenta, vencimiento, suspensión, reactivación, convenio y planes.'},
];

const EXCLUDED_SOURCES = [/^@site\/docs\/devs\//];

function siteUrl() {
  const config = fs.readFileSync(path.join(ROOT, 'docusaurus.config.ts'), 'utf8');
  const match = config.match(/^\s*url:\s*["']([^"']+)["']/m);
  if (!match) throw new Error('No encontré `url` en docusaurus.config.ts');
  return match[1].replace(/\/$/, '');
}

function readDocs(plugin) {
  const dir = path.join(GENERATED, plugin);
  if (!fs.existsSync(dir)) {
    throw new Error(`No existe ${path.relative(ROOT, dir)}. Corre primero «bun run build».`);
  }
  const docs = [];
  for (const name of fs.readdirSync(dir)) {
    if (!name.startsWith('site-') || !name.endsWith('.json')) continue;
    const meta = JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'));
    if (!meta.permalink || !meta.source) continue;
    if (meta.draft || meta.unlisted) continue;
    const fm = meta.frontMatter ?? {};
    if (fm.api || fm.info_path || fm.custom_edit_url === null) continue;
    if (EXCLUDED_SOURCES.some((re) => re.test(meta.source))) continue;
    const file = path.join(ROOT, meta.source.replace(/^@site\//, ''));
    if (!fs.existsSync(file)) continue; // metadato viejo de una página que ya no existe
    if (path.basename(file).startsWith('_')) continue;
    docs.push({...meta, file});
  }
  // La portada del apartado primero; después, el orden del árbol de carpetas (los prefijos
  // numéricos ordenan como en la barra lateral).
  const isHome = (d) => (d.frontMatter?.slug === '/' ? 0 : 1);
  return docs.sort((a, b) => isHome(a) - isHome(b) || a.source.localeCompare(b.source, 'es', {numeric: true}));
}

// Los enlaces relativos a otro .md pasan a URL absoluta, para que el agente pueda citarlos.
function absoluteLinks(text, doc, base, urlByFile) {
  return text.replace(/\]\(([^)\s]+)\)/g, (whole, target) => {
    if (/^(https?:|mailto:|tel:|#)/.test(target)) return whole;
    const [ref, anchor] = target.split('#');
    let url;
    if (ref.startsWith('/')) {
      url = base + ref;
    } else if (/\.mdx?$/.test(ref)) {
      url = urlByFile.get(path.resolve(path.dirname(doc.file), decodeURI(ref)));
    }
    if (!url) return whole;
    return `](${url}${anchor ? `#${anchor}` : ''})`;
  });
}

// Deja el texto que lee una persona: sin front matter, sin MDX, sin imágenes ni capturas pendientes.
function cleanBody(raw) {
  let text = raw.replace(/^---\n[\s\S]*?\n---\n/, '');
  text = text.replace(/\{\/\*[\s\S]*?\*\/\}/g, ''); // comentarios MDX (preguntas internas)
  text = text.replace(/<!--[\s\S]*?-->/g, '');
  text = text.replace(/^\s*(import|export)\s.*$/gm, '');
  text = text.replace(/<head>[\s\S]*?<\/head>/g, '');
  text = text.replace(/^:::note Captura pendiente[\s\S]*?^:::\s*$/gm, '');
  text = text.replace(/^\s*<VideoTutorial[^>]*\/>\s*$/gm, '');
  text = text.replace(/!\[[^\]]*\]\([^)]*\)/g, '');
  // Avisos de Docusaurus: «:::tip Título» → «Título:», y se quita el cierre.
  text = text.replace(/^:::(\w+)(?:[ \t]+(.+))?$/gm, (_, kind, title) => (title ? `${title}:` : ''));
  text = text.replace(/^:::\s*$/gm, '');
  // Etiquetas JSX/HTML: se queda el texto de adentro.
  text = text.replace(/<\/?[A-Za-z][^>]*>/g, '');
  return text.replace(/\n{3,}/g, '\n\n').trim();
}

function main() {
  const base = siteUrl();
  const index = [
    '# Manual de NubeTec',
    '',
    '> Manual oficial para clientes: el Facturador (sistema de facturación electrónica), Loble (el punto de venta) y los pagos y planes de NubeTec. En textos para el cliente, el servidor se llama «la nube» y la web de gestión, «Panel de administración».',
    '',
  ];
  const full = [
    '# Manual de NubeTec — texto completo',
    '',
    `Generado el ${new Date().toISOString().slice(0, 10)} desde ${base}. Cada página empieza con «# Título» y su URL.`,
    '',
  ];
  const sections = SECTIONS.map((section) => ({...section, docs: readDocs(section.plugin)}));
  const urlByFile = new Map(
    sections.flatMap((s) => s.docs.map((d) => [d.file, base + encodeURI(d.permalink)])),
  );
  let total = 0;
  for (const section of sections) {
    index.push(`## ${section.title}`, '', section.summary, '');
    full.push(`=== ${section.title} ===`, '');
    for (const doc of section.docs) {
      const url = urlByFile.get(doc.file);
      const desc = (doc.description ?? '').replace(/\s+/g, ' ').trim();
      index.push(`- [${doc.title}](${url})${desc ? `: ${desc}` : ''}`);
      let body = cleanBody(fs.readFileSync(doc.file, 'utf8'));
      body = absoluteLinks(body, doc, base, urlByFile).replace(/^# .*\n+/, ''); // el título ya va arriba
      full.push(`# ${doc.title}`, `URL: ${url}`, '', body, '', '---', '');
      total += 1;
    }
    index.push('');
  }
  const outputs = {'llms.txt': index.join('\n'), 'llms-full.txt': full.join('\n')};
  const targets = [path.join(ROOT, 'static')];
  if (fs.existsSync(path.join(ROOT, 'build'))) targets.push(path.join(ROOT, 'build'));
  for (const dir of targets) {
    for (const [name, content] of Object.entries(outputs)) {
      fs.writeFileSync(path.join(dir, name), content.endsWith('\n') ? content : `${content}\n`);
    }
  }
  console.log(`llms: ${total} páginas → ${targets.map((t) => path.relative(ROOT, t) || '.').join(', ')}`);
}

main();
