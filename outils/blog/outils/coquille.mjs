// Reprend l'en-tête, le pied de page, les styles et les scripts communs depuis une page
// existante du site (lecture seule). Le blog n'a donc aucune copie de la charte à entretenir :
// si le menu change dans la page de référence, le blog suit à la génération suivante.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const PAGE_REFERENCE = 'mentions-legales.html';
const LIEN_BLOG = '/blog';

function extraire(source, motif, nom) {
  const trouve = source.match(motif);
  if (!trouve) throw new Error(`${PAGE_REFERENCE} : bloc « ${nom} » introuvable. La structure de la page a changé, adaptez outils/coquille.mjs.`);
  return trouve[0];
}

/** approche.html → /approche, index.html → /, contact.html#formulaire → /contact#formulaire */
export function liensAbsolus(html) {
  return html.replace(/href="([a-z0-9-]+)\.html(#[^"]*)?"/g, (_, page, ancre = '') =>
    `href="${page === 'index' ? '/' : `/${page}`}${ancre}"`);
}

/**
 * Avec six entrées, le menu complet déborde entre 901 et 1005 px de large (mesuré).
 * Le menu compact prend donc le relais jusqu'à 1023 px au lieu de 900.
 */
export function elargirMenuCompact(html, nomPage) {
  const regle = (px) => `@media(max-width:${px}px){.nav__links,.nav__cta,.nav__divider{display:none}`;
  if (html.includes(regle(1023))) return html;
  if (html.split(regle(900)).length !== 2) throw new Error(`${nomPage} : règle du menu compact introuvable.`);
  return html.replace(regle(900), regle(1023));
}

/** Ajoute Blog après Fondateur dans les trois menus. Sans effet si le lien existe déjà. */
export function ajouterLienBlog(html, nomPage) {
  const cibles = [
    ['nav__link', '<a href="/blog" class="nav__link" data-label="Lire">Blog</a>'],
    ['nav__mobile-link', '<a href="/blog" class="nav__mobile-link">Blog</a>'],
    ['footer__link', '<a href="/blog" class="footer__link">Blog</a>'],
  ];
  for (const [classe, lien] of cibles) {
    if (new RegExp(`<a href="${LIEN_BLOG}" class="${classe}[ "]`).test(html)) continue;
    const motif = new RegExp(`^([ \\t]*)<a href="(?:/fondateur|fondateur\\.html)"\\s+class="${classe}(?: current)?"[^>]*>Fondateur</a>`, 'gm');
    const occurrences = [...html.matchAll(motif)];
    if (occurrences.length !== 1) throw new Error(`${nomPage} : ${occurrences.length} lien(s) Fondateur de classe ${classe}, un seul attendu.`);
    const [bloc, retrait] = occurrences[0];
    html = html.replace(bloc, () => `${bloc}\n${retrait}${lien}`);
  }
  return html;
}

/**
 * Le script de la page de référence s'arrête quand la page n'a aucun bloc animé, avant d'activer
 * le menu mobile. Un article n'a pas de bloc animé : sans cette correction, son menu ne s'ouvre pas.
 * Ajoute aussi la fermeture par la touche Échap, comme sur les pages principales.
 */
export function activerMenuMobile(js) {
  const arret = /^[ \t]*if\(!els\.length\) return;\n/gm;
  const fin = /(^[ \t]*)menu\.querySelectorAll\('a'\)\.forEach\(/gm;
  for (const [nom, motif] of [['arrêt sans bloc animé', arret], ['liens du menu mobile', fin]]) {
    const n = [...js.matchAll(motif)].length;
    if (n !== 1) throw new Error(`${PAGE_REFERENCE} : script « ${nom} » trouvé ${n} fois, une seule attendue. Adaptez outils/coquille.mjs.`);
  }
  return js.replace(arret, '').replace(fin, (bloc, retrait) =>
    `${retrait}document.addEventListener('keydown',function(e){ if(e.key==='Escape' && open){ burger.click(); burger.focus(); } });\n${bloc}`);
}

export async function lireCoquille(racineSite) {
  const page = (await readFile(join(racineSite, PAGE_REFERENCE), 'utf8')).replace(/\r\n/g, '\n');
  const apresPied = page.slice(page.indexOf('</footer>'));
  const styles = [...page.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1].trim());
  const scripts = [...apresPied.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1].trim());
  if (styles.length !== 2 || scripts.length < 4) throw new Error(`${PAGE_REFERENCE} : styles ou scripts communs introuvables.`);

  let corps = extraire(page, /<header class="nav"[\s\S]*?<\/header>/, 'en-tête');
  let pied = extraire(page, /<footer class="footer">[\s\S]*?<\/footer>/, 'pied de page');
  // Dernière balise </div> du bandeau : juste avant la feuille de style qui le suit.
  const bandeau = extraire(page, /<div class="cookie-banner"[\s\S]*?(?=\s*<style>)/, 'bandeau cookies');
  const separateur = '\n<!--coupe-->\n';
  [corps, pied] = ajouterLienBlog(corps + separateur + pied, PAGE_REFERENCE).split(separateur);

  const nettoyer = (html) => liensAbsolus(html).replace(/(class="(?:nav__link|footer__link)) current"/g, '$1"');
  return {
    entete: nettoyer(corps).replace(' role="banner"', ''),
    pied: nettoyer(pied),
    bandeau: liensAbsolus(bandeau),
    css: elargirMenuCompact(styles.join('\n\n'), PAGE_REFERENCE),
    js: activerMenuMobile(scripts.join('\n\n')),
    icones: page.match(/^ {2}<link (?:rel="(?:icon|apple-touch-icon|preconnect)"|href="https:\/\/fonts)[^>]*>/gm).join('\n'),
  };
}
