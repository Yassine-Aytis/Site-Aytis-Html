// Validité HTML, JSON-LD, titres, métadonnées et liens internes des pages générées.
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { HtmlValidate, FileSystemConfigLoader } from 'html-validate';

const proto = resolve(import.meta.dirname, '../..');
if (spawnSync(process.execPath, [join(proto, 'outils/generer.mjs')], { stdio: 'inherit' }).status) process.exit(1);
const valideur = new HtmlValidate(new FileSystemConfigLoader({ root: true, extends: ['html-validate:recommended'], rules: {
  'no-trailing-whitespace': 'off',
  // Conventions de style des blocs repris tels quels du site (en-tête, pied de page), sans effet sur la validité.
  'no-inline-style': 'off', 'no-implicit-button-type': 'off', 'tel-non-breaking': 'off', 'long-title': 'off',
} }));
let echecs = 0;
const attendre = (ok, message) => { if (!ok) { echecs++; console.error(`  ÉCHEC ${message}`); } };

for (const dossier of ['dist']) {
  const base = join(proto, '../..', dossier);
  const articles = existsSync(join(base, 'blog-articles')) ? readdirSync(join(base, 'blog-articles')).map((f) => `blog-articles/${f}`) : [];
  for (const f of ['blog.html', '404.html', ...articles]) {
    const page = readFileSync(join(base, f), 'utf8');
    const avant = echecs;
    const rapport = await valideur.validateString(page, f);
    for (const r of rapport.results) for (const m of r.messages) attendre(m.severity < 2, `${m.line}:${m.column} ${m.message} [${m.ruleId}]`);
    attendre((page.match(/<h1/g) || []).length === 1, 'un seul h1');
    const est404 = f === '404.html';
    attendre(est404 !== /rel="canonical"/.test(page), 'canonical présent (sauf 404)');
    if (!est404) {
      const chemin = f === 'blog.html' ? '/blog' : `/blog/${f.slice(14, -5)}`;
      for (const motif of [`rel="canonical" href="https://www.aytis.fr${chemin}"`, `property="og:url" content="https://www.aytis.fr${chemin}"`, 'og:title', 'og:description', 'og:image', 'twitter:card']) attendre(page.includes(motif), motif);
    }
    const blocs = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    if (articles.includes(f)) {
      const post = blocs.find((b) => b['@type'] === 'BlogPosting');
      for (const c of ['headline', 'description', 'datePublished', 'dateModified', 'image', 'url', 'mainEntityOfPage', 'publisher']) attendre(post?.[c], `BlogPosting.${c}`);
      attendre(page.includes(`datetime="${post.datePublished}"`), 'date visible identique au JSON-LD');
      attendre(blocs.some((b) => b['@type'] === 'BreadcrumbList' && b.itemListElement.length === 3), 'BreadcrumbList');
    }
    for (const [, lien] of page.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const fichier = lien === '/' ? 'index.html' : lien.startsWith('/assets/') ? lien : lien.startsWith('/blog/') ? `blog-articles/${lien.slice(6)}.html` : `${lien}.html`;
      attendre(existsSync(join(base, fichier)), `lien interne ${lien}`);
    }
    for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) attendre(page.includes(`id="${id}"`), `ancre #${id}`);
    console.log(`${echecs === avant ? 'OK   ' : 'ÉCHEC'} ${dossier}/${f} (${blocs.length} bloc(s) JSON-LD)`);
  }
}
if (echecs) { console.error(`${echecs} problème(s)`); process.exit(1); }
console.log('HTML, métadonnées, JSON-LD et liens internes : aucun problème.');
