// Construit le dossier public complet : pages existantes + blog + plan du site.
//   npm run generer   → dist/ à la racine du dépôt (ignoré par Git)
// Options de test : --racine, --contenu, --images, --sortie.
import { parseArgs } from 'node:util';
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lireCoquille, ajouterLienBlog, elargirMenuCompact } from './coquille.mjs';
import { lireArticles, trier, DOSSIER_IMAGES } from './articles.mjs';
import { SITE, pageArticle, pageListe, page404 } from './gabarits.mjs';

// Liste fermée : un fichier absent d'ici n'est jamais publié (docs, deliverables, discovery, README…).
const PAGES = ['index', 'approche', 'expertises', 'cas-clients', 'fondateur', 'contact', 'mentions-legales', 'politique-confidentialite'];
const BRANCHE_ESSAI = 'essai-blog';
const FICHIERS = ['robots.txt', 'google6f50892bff405817.html'];

const ici = dirname(fileURLToPath(import.meta.url));
const proto = resolve(ici, '..');
const { values: opt } = parseArgs({ options: {
  demo: { type: 'boolean', default: false },
  essai: { type: 'boolean', default: false },
  racine: { type: 'string', default: resolve(proto, '../..') },
  contenu: { type: 'string' },
  images: { type: 'string' },
  sortie: { type: 'string' },
} });
opt.images ??= opt.contenu ? join(opt.contenu, 'images') : join(opt.racine, 'assets/blog/images');
opt.contenu ??= join(opt.racine, 'content/blog');
const sortie = resolve(opt.sortie ?? join(opt.racine, opt.demo ? 'dist-demo' : 'dist'));
// Le dossier de sortie est vidé à chaque génération : on refuse tout dossier qui n'est pas un résultat précédent.
const contient = (parent, enfant) => { const r = relative(parent, resolve(enfant)); return r === '' || (!r.startsWith('..') && !isAbsolute(r)); };
const protege = [opt.racine, opt.contenu, proto, process.cwd()].some((d) => contient(sortie, d));
const inconnu = existsSync(sortie) && readdirSync(sortie).length > 0 && !(existsSync(join(sortie, 'blog.html')) && existsSync(join(sortie, '404.html')));
if (protege || inconnu) {
  console.error(`Dossier de sortie refusé, rien n'est effacé : ${sortie}`);
  process.exit(1);
}
const dossierImages = opt.images;
const empreinte = (t) => createHash('sha256').update(t).digest('hex').slice(0, 10);

// 1. Lecture et contrôles. Rien n'est écrit tant qu'une erreur subsiste.
const tous = await lireArticles(opt.contenu, dossierImages);
const articles = tous.filter((a) => a.en_ligne === true && (opt.demo || !a.demonstration)).sort(trier);
const cibles = new Set(['/', '/blog', ...PAGES.filter((p) => p !== 'index').map((p) => `/${p}`), ...articles.map((a) => `/blog/${a.slug}`)]);
for (const a of articles) for (const lien of a.liens ?? []) {
  const chemin = lien.split(/[?#]/)[0];
  if (chemin.startsWith('/') && !chemin.startsWith('/assets/') && !cibles.has(chemin)) a.erreurs.push(`lien interne sans destination : ${lien}`);
}
let erreurs = 0;
for (const a of tous) {
  for (const e of a.erreurs) { erreurs++; console.error(`ERREUR  ${a.slug}.md : ${e}`); }
  for (const w of a.avertissements) console.warn(`Conseil ${a.slug}.md : ${w}`);
}
for (const f of await readdir(opt.racine)) {
  if (f.endsWith('.html') && f !== '404.html' && !PAGES.includes(f.slice(0, -5)) && !FICHIERS.includes(f)) console.warn(`Attention : ${f} n’est pas dans la liste publique, il ne sera pas publié.`);
}
if (erreurs) { console.error(`\n${erreurs} erreur(s) : rien n’a été généré.`); process.exit(1); }

const coquille = await lireCoquille(opt.racine);
const css = `${coquille.css}\n${await readFile(join(ici, 'blog.css'), 'utf8')}`;
const ctx = { coquille, demo: opt.demo, versions: { css: empreinte(css), js: empreinte(coquille.js) } };

// 2. Plan du site : l'existant est conservé, seules les entrées /blog sont recalculées.
const base = (await readFile(join(opt.racine, 'sitemap.xml'), 'utf8')).replace(/\r\n/g, '\n')
  .replace(/\s*<url>\s*<loc>https:\/\/www\.aytis\.fr\/blog(?:\/[^<]*)?<\/loc>[\s\S]*?<\/url>/g, '');
const modif = (a) => a.mise_a_jour || a.date;
const entrees = articles.length ? [['/blog', articles.map(modif).sort().at(-1)], ...articles.map((a) => [`/blog/${a.slug}`, modif(a)])] : [];
const sitemap = base.replace('</urlset>', () => `${entrees.map(([c, d]) => `  <url>\n    <loc>${SITE}${c}</loc>\n    <lastmod>${d}</lastmod>\n  </url>\n\n`).join('')}</urlset>`);

// 3. Écriture.
await rm(sortie, { recursive: true, force: true });
await mkdir(join(sortie, 'blog-articles'), { recursive: true });
for (const p of PAGES) {
  const source = (await readFile(join(opt.racine, `${p}.html`), 'utf8')).replace(/\r\n/g, '\n');
  await writeFile(join(sortie, `${p}.html`), ajouterLienBlog(elargirMenuCompact(source, `${p}.html`), `${p}.html`));
}
for (const f of FICHIERS) await cp(join(opt.racine, f), join(sortie, f));
const imagesDuBlog = join(opt.racine, 'assets', 'blog');
await cp(join(opt.racine, 'assets'), join(sortie, 'assets'), { recursive: true, filter: (f) => !resolve(f).startsWith(resolve(imagesDuBlog)) });
await mkdir(join(sortie, DOSSIER_IMAGES), { recursive: true });
// Seules les images d'articles en ligne partent dans le dossier public.
for (const src of new Set(articles.flatMap((a) => a.images))) await cp(join(dossierImages, src.slice(DOSSIER_IMAGES.length)), join(sortie, src));
await cp(join(opt.racine, '.htaccess'), join(sortie, '.htaccess'));
if (!opt.demo && existsSync(join(opt.racine, 'admin'))) {
  await cp(join(opt.racine, 'admin'), join(sortie, 'admin'), { recursive: true });
  // Hostinger fait garder les .js et .css sept jours : une empreinte force l'administration à prendre la dernière version.
  const apercu = (await readFile(join(sortie, 'admin/apercu.js'), 'utf8')).replace("'/assets/blog/blog.css'", `'/assets/blog/blog.css?v=${ctx.versions.css}'`);
  await writeFile(join(sortie, 'admin/apercu.js'), apercu);
  const accueil = await readFile(join(sortie, 'admin/index.html'), 'utf8');
  await writeFile(join(sortie, 'admin/index.html'), accueil.replace('src="apercu.js"', `src="apercu.js?v=${empreinte(apercu)}"`));
}

// Site d'essai : invisible pour les moteurs, et son administration écrit dans la branche d'essai, jamais dans redaction.
if (opt.essai) {
  const remplacer = async (fichier, avant, apres) => {
    const texte = await readFile(join(sortie, fichier), 'utf8');
    if (texte.split(avant).length !== 2) throw new Error(`Mode essai : réglage introuvable dans ${fichier}.`);
    await writeFile(join(sortie, fichier), texte.replace(avant, apres));
  };
  await remplacer('.htaccess', 'Header set X-Frame-Options "SAMEORIGIN"', 'Header set X-Frame-Options "SAMEORIGIN"\nHeader set X-Robots-Tag "noindex, nofollow"');
  await remplacer('admin/config.yml', /^  branch: redaction$/m, `  branch: ${BRANCHE_ESSAI}`);
}
await writeFile(join(sortie, 'sitemap.xml'), sitemap);
await writeFile(join(sortie, 'assets/blog/blog.css'), css);
await writeFile(join(sortie, 'assets/blog/blog.js'), coquille.js);
await writeFile(join(sortie, 'blog.html'), pageListe({ ...ctx, articles }));
await writeFile(join(sortie, '404.html'), page404(ctx));
for (const article of articles) await writeFile(join(sortie, 'blog-articles', `${article.slug}.html`), pageArticle({ ...ctx, article }));

console.log(`${articles.length} article(s) en ligne, ${tous.length - articles.length} écarté(s) (hors ligne ou démonstration) → ${sortie}`);
