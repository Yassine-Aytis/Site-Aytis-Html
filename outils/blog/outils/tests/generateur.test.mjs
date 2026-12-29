import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { analyser } from '../articles.mjs';
import { ajouterLienBlog, elargirMenuCompact } from '../coquille.mjs';
import { html, jsonLd, dateLisible } from '../gabarits.mjs';

const proto = resolve(import.meta.dirname, '../..');
const racine = resolve(proto, '../..');
const fiche = (corps, plus = {}) => {
  const f = { titre: 'Titre', description: 'x'.repeat(80), date: '2026-01-15', en_ligne: true, ...plus };
  return `---\n${Object.entries(f).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: ${/^\d{4}-/.test(v) ? v : JSON.stringify(v)}`).join('\n')}\n---\n${corps}`;
};
const erreursDe = (corps, plus, nom = 'a.md') => analyser(nom, fiche(corps, plus)).erreurs.join(' | ');
const generer = (contenus, ...options) => {
  const dossier = mkdtempSync(join(tmpdir(), 'blog-aytis-'));
  for (const [nom, texte] of Object.entries(contenus)) writeFileSync(join(dossier, nom), texte);
  const sortie = join(dossier, 'sortie');
  const r = spawnSync(process.execPath, [join(proto, 'outils/generer.mjs'), '--racine', racine, '--contenu', dossier, '--sortie', sortie, ...options], { encoding: 'utf8' });
  return { ...r, lire: (f) => readFileSync(join(sortie, f), 'utf8'), existe: (f) => existsSync(join(sortie, f)), fichiers: () => readdirSync(sortie, { recursive: true }).map((f) => f.replaceAll('\\', '/')), nettoyer: () => rmSync(dossier, { recursive: true, force: true }) };
};

test('le HTML saisi dans le Markdown est échappé', () => {
  const { corps } = analyser('a.md', fiche('<script>alert(1)</script>\n\n<img src=x onerror=alert(1)>\n\nTexte <b onclick="x()">gras</b> & < >'));
  assert.doesNotMatch(corps, /<script|<img|<b[ >]/);
  assert.match(corps, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(corps, /&amp; &lt; &gt;/);
});

test('les liens et images dangereux ou externes sont refusés', () => {
  for (const u of ['javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,x', 'vbscript:x', '&#106;avascript:alert(1)']) assert.doesNotMatch(analyser('a.md', fiche(`[x](${u})`)).corps, /href=/, u);
  assert.match(erreursDe('[x](//mechant.example/)'), /refusé/);
  assert.match(erreursDe('[x](approche.html)'), /refusé/);
  assert.match(erreursDe('![x](https://ailleurs.example/i.png)'), /refusée/);
  assert.match(erreursDe('![x](/assets/blog/images/../../secret.png)'), /refusée/);
  assert.match(erreursDe('![x](/assets/blog/images/i.svg)'), /refusée/);
  assert.match(erreursDe('![](/assets/blog/images/i.png)'), /texte alternatif/);
});

test('titre et description ne sortent ni des attributs ni du JSON-LD', () => {
  const piege = '"><script>alert(1)</script></script>\'&';
  assert.equal(String(html`<a title="${piege}">`).match(/[<>]/g).length, 2);
  const bloc = String(jsonLd({ headline: piege }));
  assert.equal(bloc.match(/<\/script>/g).length, 1);
  assert.equal(JSON.parse(bloc.replace(/^<script[^>]*>|<\/script>$/g, '')).headline, piege);
  const g = generer({ 'piege.md': fiche('Texte', { titre: piege, description: piege + 'x'.repeat(60) }) });
  const page = g.lire('blog-articles/piege.html');
  assert.equal((page.match(/<script/g) || []).length, 3, 'deux blocs JSON-LD et blog.js, rien de plus');
  assert.doesNotMatch(g.lire('blog.html'), /<script>alert/);
  g.nettoyer();
});

test('le menu mobile fonctionne sur une page sans bloc animé', () => {
  const g = generer({ 'simple.md': fiche('Texte') });
  assert.doesNotMatch(g.lire('blog-articles/simple.html'), /data-r[ =>]/);
  const js = g.lire('assets/blog/blog.js');
  assert.doesNotMatch(js, /if\(!els\.length\) return;/);
  assert.match(js, /e\.key==='Escape' && open/);
  g.nettoyer();
});

test('la fiche est contrôlée', () => {
  assert.match(analyser('a.md', 'sans fiche').erreurs[0], /absente/);
  assert.match(erreursDe('x', { titre: undefined }), /obligatoire absent : « titre »/);
  assert.match(erreursDe('x', { date: '2026-02-30' }), /date réelle/);
  assert.match(erreursDe('x', { date: '2999-01-01' }), /futur/);
  assert.match(erreursDe('x', { mise_a_jour: '2025-01-01' }), /précède/);
  assert.match(erreursDe('x', { en_lignes: true }), /champ inconnu/);
  assert.match(erreursDe('x', { en_ligne: 'oui' }), /true ou false/);
  assert.match(erreursDe('x', {}, 'Été 2026.md'), /nom de fichier/);
  assert.match(erreursDe('x', {}, '..%2Fx.md'), /nom de fichier/);
  assert.match(erreursDe('# Un titre 1'), /niveau 1/);
  assert.match(erreursDe('#### Trop bas'), /saute un niveau/);
  assert.match(erreursDe(''), /article vide/);
  assert.equal(erreursDe('Texte\n\n## Partie\n\n### Sous-partie'), '');
});

test('les ancres sont uniques, sans accent, et ne heurtent pas celles de la page', () => {
  const { sommaire } = analyser('a.md', fiche('## Été & après\n\n## Été & après\n\n## Main content'));
  assert.deepEqual(sommaire.map((s) => s.id), ['ete-apres', 'ete-apres-2', 'main-content-2']);
});

test('BOM et fins de ligne Windows sont acceptés', () => assert.deepEqual(analyser('a.md', '\uFEFF' + fiche('Texte').replace(/\n/g, '\r\n')).erreurs, []));
test('dates en français', () => { assert.equal(dateLisible('2026-01-01'), '1er janvier 2026'); assert.equal(dateLisible('2026-12-31'), '31 décembre 2026'); });

test('une erreur bloque toute la génération', () => {
  const g = generer({ 'bon.md': fiche('Texte'), 'mauvais.md': fiche('Texte', { date: '2026-13-01' }) });
  assert.equal(g.status, 1);
  assert.match(g.stderr, /mauvais\.md/);
  assert.equal(g.existe('blog.html'), false);
  g.nettoyer();
});

test('un lien interne cassé bloque la génération, y compris vers un article hors ligne', () => {
  const g = generer({ 'a.md': fiche('[x](/blog/b) [y](/page-absente)'), 'b.md': fiche('Texte', { en_ligne: false }) });
  assert.equal(g.status, 1);
  assert.match(g.stderr, /\/blog\/b/);
  assert.match(g.stderr, /\/page-absente/);
  g.nettoyer();
});

test('cycle : publication, mise à jour, dépublication', () => {
  let g = generer({ 'mon-article.md': fiche('Texte') });
  assert.equal(g.status, 0, g.stderr);
  assert.match(g.lire('sitemap.xml'), /blog\/mon-article<\/loc>\s*<lastmod>2026-01-15/);
  assert.match(g.lire('blog.html'), /href="\/blog\/mon-article"/);
  assert.match(g.lire('blog-articles/mon-article.html'), /content="index, follow"/);
  assert.match(g.lire('blog.html'), /content="index, follow"/);
  g.nettoyer();
  g = generer({ 'mon-article.md': fiche('Texte', { mise_a_jour: '2026-02-01' }) });
  assert.match(g.lire('sitemap.xml'), /blog\/mon-article<\/loc>\s*<lastmod>2026-02-01/);
  assert.match(g.lire('blog-articles/mon-article.html'), /Mis à jour le/);
  assert.match(g.lire('blog-articles/mon-article.html'), /"dateModified": "2026-02-01"/);
  g.nettoyer();
  g = generer({ 'mon-article.md': fiche('Texte', { en_ligne: false }) });
  assert.equal(g.existe('blog-articles/mon-article.html'), false);
  assert.doesNotMatch(g.lire('sitemap.xml'), /\/blog/);
  assert.match(g.lire('blog.html'), /Aucun article/);
  assert.match(g.lire('blog.html'), /noindex/);
  g.nettoyer();
});

test('un article sans « en_ligne » reste hors ligne', () => {
  const g = generer({ 'a.md': fiche('Texte', { en_ligne: undefined }) });
  assert.equal(g.existe('blog-articles/a.html'), false);
  g.nettoyer();
});

test('un exemple ne sort jamais du mode démonstration, et la démonstration est en noindex', () => {
  const contenu = { 'exemple.md': fiche('Texte', { demonstration: true }) };
  let g = generer(contenu);
  assert.equal(g.existe('blog-articles/exemple.html'), false);
  g.nettoyer();
  g = generer(contenu, '--demo');
  for (const f of ['blog.html', '404.html', 'blog-articles/exemple.html']) assert.match(g.lire(f), /content="noindex, nofollow"/);
  for (const f of ['blog.html', 'blog-articles/exemple.html']) assert.match(g.lire(f), /Exemple, ne pas publier/);
  g.nettoyer();
});

test('auteur facultatif', () => {
  const g = generer({ 'a.md': fiche('Texte'), 'b.md': fiche('Texte', { auteur: 'Prénom Nom' }) });
  assert.doesNotMatch(g.lire('blog-articles/a.html'), /"author"|Par /);
  assert.match(g.lire('blog-articles/b.html'), /"author"[\s\S]*"Prénom Nom"/);
  g.nettoyer();
});

test('le dossier public ne contient que la liste autorisée', () => {
  const g = generer({ 'a.md': fiche('Texte') });
  const fichiers = g.fichiers();
  assert.equal(fichiers.some((f) => /^(docs|deliverables|discovery|prototypes|outils|content|\.git|README)/i.test(f)), false);
  assert.equal(fichiers.some((f) => /\.(md|docx|csv|yml)$/.test(f) && f !== 'admin/config.yml'), false);
  g.nettoyer();
});

test('les 8 pages ne changent que par trois liens Blog et le seuil du menu compact', () => {
  const pages = ['index', 'approche', 'expertises', 'cas-clients', 'fondateur', 'contact', 'mentions-legales', 'politique-confidentialite'];
  for (const p of pages) {
    const avant = readFileSync(join(racine, `${p}.html`), 'utf8').replace(/\r\n/g, '\n');
    const modifier = (t) => ajouterLienBlog(elargirMenuCompact(t, p), p);
    const apres = modifier(avant);
    const lignes = apres.split('\n').filter((l) => /href="\/blog"/.test(l));
    assert.equal(lignes.length, 3, p);
    assert.equal(apres.split('\n').filter((l) => !/href="\/blog"/.test(l)).join('\n').replace('@media(max-width:1023px){.nav__links', '@media(max-width:900px){.nav__links'), avant, p);
    assert.equal(modifier(apres), apres, `${p} : idempotent`);
  }
});

test('le plan du site d’origine est conservé à l’identique sans article', () => {
  const g = generer({});
  assert.equal(g.lire('sitemap.xml'), readFileSync(join(racine, 'sitemap.xml'), 'utf8').replace(/\r\n/g, '\n'));
  g.nettoyer();
});

test('l’administration propose exactement les champs connus du générateur et ne publie jamais directement', async () => {
  const { load } = await import('js-yaml');
  const config = load(readFileSync(join(racine, 'admin/config.yml'), 'utf8'));
  const champs = config.collections[0].fields.map((f) => f.name).filter((n) => n !== 'body').sort();
  assert.deepEqual(champs, ['auteur', 'date', 'description', 'en_ligne', 'image', 'image_alt', 'mise_a_jour', 'position', 'titre', 'titre_seo']);
  assert.equal(config.collections[0].folder, 'content/blog');
  assert.equal(config.publish_mode.type, 'editorial_workflow');
  assert.equal(config.publish_mode.direct_publish, false);
});

test('le site d’essai est invisible des moteurs et n’écrit jamais dans redaction ; le vrai site n’est pas touché', () => {
  const essai = generer({ 'a.md': fiche('Texte') }, '--essai'), vrai = generer({ 'a.md': fiche('Texte') });
  assert.equal(essai.status, 0, essai.stderr);
  assert.match(essai.lire('.htaccess'), /X-Robots-Tag "noindex, nofollow"/);
  assert.match(essai.lire('admin/config.yml'), /^  branch: essai-blog$/m);
  assert.doesNotMatch(essai.lire('admin/config.yml'), /branch: (main|redaction)/);
  assert.doesNotMatch(vrai.lire('.htaccess'), /noindex/);
  assert.match(vrai.lire('admin/config.yml'), /^  branch: redaction$/m);
  essai.nettoyer(); vrai.nettoyer();
});

test('les articles numérotés viennent d’abord, les autres suivent du plus récent au plus ancien', () => {
  const g = generer({ 'c.md': fiche('T', { date: '2026-01-03' }), 'b.md': fiche('T', { date: '2026-01-01', position: 2 }), 'd.md': fiche('T', { date: '2026-01-04' }), 'a.md': fiche('T', { date: '2026-01-02', position: 1 }) });
  assert.equal(g.status, 0, g.stderr);
  assert.deepEqual([...g.lire('blog.html').matchAll(/blog-item__titre"><a href="\/blog\/(\w)"/g)].map((m) => m[1]), ['a', 'b', 'd', 'c']);
  assert.match(analyser('a.md', fiche('T', { position: 0 })).erreurs.join(), /nombre entier/);
  g.nettoyer();
});

test('un auteur qui a une page sur le site y renvoie', () => {
  const g = generer({ 'a.md': fiche('Texte', { auteur: 'Yassine Bourri' }) });
  const page = g.lire('blog-articles/a.html');
  assert.match(page, /Par <a href="\/fondateur">Yassine Bourri<\/a>/);
  assert.match(page, /"url": "https:\/\/www\.aytis\.fr\/fondateur"/);
  g.nettoyer();
});
