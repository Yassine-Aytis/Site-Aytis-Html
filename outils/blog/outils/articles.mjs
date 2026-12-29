// Lecture, contrôle et conversion des articles Markdown.
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { load, CORE_SCHEMA } from 'js-yaml';
import MarkdownIt from 'markdown-it';

const CHAMPS = { titre: 'string', titre_seo: 'string', description: 'string', date: 'string', mise_a_jour: 'string', auteur: 'string', image: 'string', image_alt: 'string', position: 'number', en_ligne: 'boolean', demonstration: 'boolean' };
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const DOSSIER_IMAGES = '/assets/blog/images/';
const IMAGE = /^\/assets\/blog\/images\/[a-z0-9][a-z0-9._-]*\.(?:jpe?g|png|webp)$/;

const dateValide = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v);
const aujourdhui = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' }).format(new Date());
const enSlug = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';

/** Largeur et hauteur d'un PNG, JPEG ou WebP, pour réserver la place de l'image à l'écran. */
export function dimensions(o) {
  if (o.readUInt32BE(0) === 0x89504e47) return { l: o.readUInt32BE(16), h: o.readUInt32BE(20) };
  if (o.toString('latin1', 0, 4) === 'RIFF' && o.toString('latin1', 8, 12) === 'WEBP') {
    const type = o.toString('latin1', 12, 16);
    if (type === 'VP8X') return { l: o.readUIntLE(24, 3) + 1, h: o.readUIntLE(27, 3) + 1 };
    if (type === 'VP8 ') return { l: o.readUInt16LE(26) & 0x3fff, h: o.readUInt16LE(28) & 0x3fff };
    if (type === 'VP8L') { const b = o.readUInt32LE(21); return { l: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 }; }
  }
  if (o.readUInt16BE(0) === 0xffd8) {
    for (let i = 2; i + 9 < o.length;) {
      if (o[i] !== 0xff) return null;
      const m = o[i + 1];
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { l: o.readUInt16BE(i + 7), h: o.readUInt16BE(i + 5) };
      i += 2 + o.readUInt16BE(i + 2);
    }
  }
  return null;
}

/** html:false : toute balise HTML saisie est affichée comme du texte, jamais interprétée. */
function convertir(markdown, tailleImage) {
  const md = new MarkdownIt({ html: false, linkify: false, typographer: false });
  const jetons = md.parse(markdown, {});
  const sommaire = [], liens = [], images = [], erreurs = [], ids = new Set(['main-content', 'titre-page', 'cookie-banner', 'cookie-close', 'nav-mobile']);
  let niveau = 1;
  jetons.forEach((j, i) => {
    if (j.type === 'heading_open') {
      const n = Number(j.tag[1]);
      const texte = jetons[i + 1].children.filter((c) => ['text', 'code_inline'].includes(c.type)).map((c) => c.content).join('');
      if (n === 1) erreurs.push(`le titre « ${texte} » est de niveau 1. Utilisez « ## » (niveau 2) : le niveau 1 est réservé au titre de l’article`);
      else if (n > niveau + 1) erreurs.push(`le titre « ${texte} » saute un niveau`);
      niveau = n;
      let id = enSlug(texte);
      for (let k = 2; ids.has(id); k++) id = `${enSlug(texte)}-${k}`;
      ids.add(id);
      j.attrSet('id', id);
      if (n === 2) sommaire.push({ id, texte });
    }
    for (const c of j.children || []) {
      if (c.type === 'link_open') liens.push(c.attrGet('href'));
      if (c.type === 'image') {
        const src = c.attrGet('src');
        images.push({ src, alt: c.content });
        c.attrSet('loading', 'lazy');
        const t = tailleImage(src);
        if (t) { c.attrSet('width', String(t.l)); c.attrSet('height', String(t.h)); }
      }
    }
  });
  // Tableau large : défilement horizontal accessible au clavier, sans élargir la page.
  // À partir de trois colonnes, chaque ligne devient une fiche sur téléphone : la cellule porte le nom de sa colonne.
  let tableau = 0, entetes = [], colonne = 0;
  jetons.forEach((j, i) => {
    if (j.type === 'table_open') entetes = [];
    else if (j.type === 'th_open') entetes.push(jetons[i + 1].content.replace(/[*_`]/g, ''));
    else if (j.type === 'tr_open') colonne = 0;
    else if (j.type === 'td_open') { if (entetes[colonne]) j.attrSet('data-colonne', entetes[colonne]); colonne++; }
    else if (j.type === 'thead_close') jetons.findLast((x, k) => k < i && x.type === 'table_open').meta = entetes.length;
  });
  md.renderer.rules.table_open = (t, i) => `<section class="blog-tableau${t[i].meta > 2 ? ' blog-tableau--fiches' : ''}" tabindex="0" aria-label="Tableau ${++tableau}">\n<table>\n`;
  md.renderer.rules.table_close = () => '</table>\n</section>\n';
  return { corps: md.renderer.render(jetons, md.options, {}).trim(), sommaire, liens, images, erreurs };
}

export function analyser(nomFichier, source, { tailleImage = () => null, imageExiste = () => true } = {}) {
  const erreurs = [], avertissements = [];
  const slug = basename(nomFichier, '.md');
  const texte = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const parties = texte.match(/^---\n([\s\S]*?)\n---(?:\n([\s\S]*))?$/);
  if (!parties) return { slug, erreurs: ['fiche d’en-tête absente ou mal fermée (lignes ---)'], avertissements };
  let fiche;
  try { fiche = load(parties[1], { schema: CORE_SCHEMA }); } catch (e) { return { slug, erreurs: [`fiche d’en-tête illisible : ${e.reason || e.message}`], avertissements }; }
  if (!fiche || typeof fiche !== 'object' || Array.isArray(fiche)) return { slug, erreurs: ['fiche d’en-tête vide'], avertissements };

  if (!SLUG.test(slug) || slug.length > 90) erreurs.push('nom de fichier invalide : minuscules sans accent, chiffres et tirets, 90 caractères au plus');
  for (const [cle, valeur] of Object.entries(fiche)) {
    if (!Object.hasOwn(CHAMPS, cle)) erreurs.push(`champ inconnu « ${cle} »`);
    else if (valeur === null || valeur === '') delete fiche[cle];
    else if (typeof valeur !== CHAMPS[cle]) erreurs.push(`champ « ${cle} » : ${{ boolean: 'true ou false', number: 'nombre' }[CHAMPS[cle]] || 'texte'} attendu`);
  }
  if (typeof fiche.position === 'number' && !(Number.isInteger(fiche.position) && fiche.position > 0)) erreurs.push('« position » doit être un nombre entier : 1, 2, 3…');
  for (const cle of ['titre', 'description', 'date']) if (!fiche[cle]) erreurs.push(`champ obligatoire absent : « ${cle} »`);
  for (const cle of ['date', 'mise_a_jour']) if (fiche[cle] && !dateValide(fiche[cle])) erreurs.push(`« ${cle} » doit être une date réelle au format AAAA-MM-JJ`);
  if (fiche.en_ligne && fiche.date > aujourdhui()) erreurs.push('« date » est dans le futur : la publication programmée n’est pas gérée');
  if (fiche.mise_a_jour && fiche.mise_a_jour < fiche.date) erreurs.push('« mise_a_jour » précède « date »');
  if (fiche.mise_a_jour > aujourdhui()) erreurs.push('« mise_a_jour » est dans le futur');
  if (typeof fiche.description === 'string' && (fiche.description.length < 50 || fiche.description.length > 170)) avertissements.push(`description de ${fiche.description.length} caractères (50 à 170 conseillés)`);

  const rendu = convertir(parties[2] || '', tailleImage);
  erreurs.push(...rendu.erreurs);
  if (!rendu.corps) erreurs.push('article vide');
  if (fiche.image) rendu.images.push({ src: fiche.image, alt: fiche.image_alt });
  for (const { src, alt } of rendu.images) {
    if (!IMAGE.test(src)) erreurs.push(`image « ${src} » refusée : fichier jpg, png ou webp dans ${DOSSIER_IMAGES}`);
    else if (!imageExiste(src)) erreurs.push(`image introuvable : ${src}`);
    if (!alt) erreurs.push(`texte alternatif absent pour l’image ${src}`);
  }
  for (const lien of rendu.liens) {
    if (!/^(?:https?:\/\/|mailto:|\/(?!\/)|#)/i.test(lien)) erreurs.push(`lien « ${lien} » refusé : utilisez une adresse https:// ou un chemin du site commençant par /`);
  }
  return { ...fiche, slug, corps: rendu.corps, sommaire: rendu.sommaire, liens: rendu.liens, images: rendu.images.map((i) => i.src), dimensions: fiche.image && tailleImage(fiche.image), erreurs, avertissements };
}

// Les articles numérotés viennent en tête, dans l'ordre choisi ; les autres suivent, du plus récent au plus ancien.
export const trier = (a, b) => (a.position ?? Infinity) - (b.position ?? Infinity) || b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug);

export async function lireArticles(dossier, dossierImages) {
  const fichiers = existsSync(dossier) ? (await readdir(dossier)).filter((f) => f.endsWith('.md')).sort() : [];
  const tailles = new Map();
  if (existsSync(dossierImages)) for (const f of await readdir(dossierImages)) {
    if (IMAGE.test(DOSSIER_IMAGES + f)) tailles.set(DOSSIER_IMAGES + f, dimensions(await readFile(join(dossierImages, f))));
  }
  const options = { tailleImage: (s) => tailles.get(s), imageExiste: (s) => tailles.has(s) };
  return Promise.all(fichiers.map(async (f) => analyser(f, await readFile(join(dossier, f), 'utf8'), options)));
}
