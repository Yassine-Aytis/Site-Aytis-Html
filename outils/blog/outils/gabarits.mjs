// Gabarits HTML. Toute valeur insérée dans html`…` est échappée, sauf passage explicite par brut().
export const SITE = 'https://www.aytis.fr';
const IMAGE_PARTAGE = '/assets/og-image.jpg';
// Auteurs qui ont une page de présentation sur le site.
const PAGES_AUTEURS = { 'Yassine Bourri': '/fondateur' };

class Brut { constructor(texte) { this.texte = texte; } toString() { return this.texte; } }
export const brut = (texte) => new Brut(String(texte));
export const echapper = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rendre = (v) => v === null || v === undefined || v === false ? '' : Array.isArray(v) ? v.map(rendre).join('') : v instanceof Brut ? v.texte : echapper(v);
export const html = (parties, ...valeurs) => brut(parties.reduce((acc, p, i) => acc + rendre(valeurs[i - 1]) + p));

// « < » est encodé : un titre contenant </script> ne peut pas fermer le bloc JSON-LD.
export const jsonLd = (objet) => brut(`<script type="application/ld+json">\n${JSON.stringify(objet, null, 2).replace(/</g, '\\u003c')}\n</script>`);

const formatDate = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const dateLisible = (iso) => formatDate.format(new Date(`${iso}T00:00:00Z`)).replace(/^1 /, '1er ');

const EDITEUR = {
  '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'AYTIS', url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/assets/apple-touch-icon.png` },
};

function page({ coquille, versions, demo, indexable, titre, description, chemin, type = 'website', image, meta = '', donnees = [], menuActif = false, contenu }) {
  const url = chemin && `${SITE}${chemin}`;
  const visuel = `${SITE}${image || IMAGE_PARTAGE}`;
  const entete = menuActif
    ? coquille.entete.replace('class="nav__link" data-label="Lire"', `class="nav__link current"${menuActif === 'page' ? ' aria-current="page"' : ''} data-label="Lire"`)
    : coquille.entete;
  return html`<!DOCTYPE html>
<html lang="fr" data-page="blog">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${titre}</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="${indexable ? 'index, follow' : 'noindex, nofollow'}">
${url && html`  <link rel="canonical" href="${url}">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="AYTIS">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:title" content="${titre}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${visuel}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${titre}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${visuel}">
`}${meta}${brut(coquille.icones)}
  <link rel="stylesheet" href="/assets/blog/blog.css?v=${versions.css}">
  <noscript><style>[data-r]{opacity:1;filter:none;transform:none}</style></noscript>
${donnees.map(jsonLd)}
</head>
<body>
<div class="grain" aria-hidden="true"></div>
<a class="skip-link" href="#main-content">Aller au contenu principal</a>
${brut(entete)}
<main id="main-content" tabindex="-1">
${demo && html`<p class="blog-demo">Exemple, ne pas publier <span>· prototype local, contenu fictif</span></p>`}
${contenu}
</main>
${brut(coquille.pied)}
${brut(coquille.bandeau)}
<script src="/assets/blog/blog.js?v=${versions.js}"></script>
</body>
</html>
`.toString();
}

// « est-il » ne doit pas être coupé en fin de ligne : le mot composé reste d'un seul tenant à l'affichage.
const solidaire = (texte) => texte.split(/([\p{L}]+-(?:t-)?(?:il|elle|on|ils|elles|vous|nous|je|tu|ce)(?![\p{L}]))/u).map((m, i) => (i % 2 ? html`<span class="insecable">${m}</span>` : html`${m}`));

const heros = ({ fil, surtitre, titre, chapo, pied, liste }) => html`<section class="blog-hero${liste ? ' blog-hero--liste' : ''}" aria-labelledby="titre-page">
  <div class="blog-hero__inner">
    ${fil}
    ${surtitre && html`<span class="blog-hero__overline">${surtitre}</span>`}
    <h1 class="blog-hero__title" id="titre-page">${typeof titre === 'string' ? solidaire(titre) : titre}</h1>
    <p class="blog-hero__sub">${chapo}</p>
    ${pied}
  </div>
</section>`;

export function pageListe({ articles, ...ctx }) {
  return page({
    ...ctx,
    // Une liste vide n'apporte rien aux moteurs : elle reste hors index jusqu'au premier article.
    indexable: !ctx.demo && articles.length > 0,
    titre: 'Blog : AMOA, IA et projets informatiques | AYTIS',
    description: 'Articles AYTIS sur l’AMOA, l’IA et la conduite des projets informatiques : cadrer, concevoir, valider avec les métiers.',
    chemin: '/blog',
    menuActif: 'page',
    donnees: articles.length ? [{ '@context': 'https://schema.org', '@type': 'Blog', name: 'Blog AYTIS', url: `${SITE}/blog`, inLanguage: 'fr-FR', publisher: EDITEUR }] : [],
    contenu: html`${heros({
      surtitre: 'Blog',
      liste: true,
      titre: html`Comprendre, structurer,<br><em>concevoir.</em>`,
      chapo: 'Articles sur l’AMOA, l’IA et la conduite des projets informatiques.',
    })}
<section class="blog-liste" aria-labelledby="titre-liste">
  <h2 class="overline" id="titre-liste">Articles</h2>
${articles.length ? html`  <ul class="blog-liste__items">
${articles.map((a) => html`    <li class="blog-item" data-r>
      <time class="blog-item__date" datetime="${a.date}">${dateLisible(a.date)}</time>
      <div>
        <h3 class="blog-item__titre"><a href="/blog/${a.slug}">${solidaire(a.titre)}</a></h3>
        <p class="blog-item__texte">${a.description}</p>
      </div>
      <span class="blog-item__fleche" aria-hidden="true">→</span>
    </li>
`)}  </ul>` : html`  <div class="blog-vide">
    <p class="blog-vide__texte">Aucun article n’est publié pour le moment.</p>
    <p class="blog-vide__liens">
      <a href="/approche" class="btn btn--ghost">Découvrir notre approche</a>
      <a href="/expertises" class="btn btn--ghost">Voir nos expertises</a>
    </p>
  </div>`}
</section>`,
  });
}

export function pageArticle({ article: a, ...ctx }) {
  // La liste des sources reste accessible en bas de page, sans encombrer le sommaire.
  const parties = a.sommaire.filter((s) => s.texte !== 'Sources');
  const url = `${SITE}/blog/${a.slug}`;
  const modifie = a.mise_a_jour && a.mise_a_jour !== a.date;
  return page({
    ...ctx,
    indexable: !ctx.demo,
    titre: a.titre_seo || `${a.titre} | AYTIS`,
    description: a.description,
    chemin: `/blog/${a.slug}`,
    type: 'article',
    image: a.image,
    menuActif: 'section',
    meta: html`  <meta property="article:published_time" content="${a.date}">
${modifie && html`  <meta property="article:modified_time" content="${a.mise_a_jour}">
`}`,
    donnees: [
      {
        '@context': 'https://schema.org', '@type': 'BlogPosting',
        headline: a.titre, description: a.description,
        datePublished: a.date, dateModified: a.mise_a_jour || a.date,
        inLanguage: 'fr-FR', url, mainEntityOfPage: url,
        image: `${SITE}${a.image || IMAGE_PARTAGE}`,
        ...(a.auteur && { author: { '@type': 'Person', name: a.auteur, ...(PAGES_AUTEURS[a.auteur] && { '@id': `${SITE}${PAGES_AUTEURS[a.auteur]}#personne`, url: `${SITE}${PAGES_AUTEURS[a.auteur]}` }) } }),
        publisher: EDITEUR,
      },
      {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [['Accueil', `${SITE}/`], ['Blog', `${SITE}/blog`], [a.titre, url]]
          .map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
      },
    ],
    contenu: html`<article>
${heros({
      fil: html`<nav class="blog-fil" aria-label="Fil d’Ariane"><ol>
      <li><a href="/">Accueil</a></li>
      <li><a href="/blog">Blog</a></li>
      <li aria-current="page">${a.titre}</li>
    </ol></nav>`,
      titre: a.titre,
      chapo: a.description,
      pied: html`<p class="blog-hero__meta">Publié le <time datetime="${a.date}">${dateLisible(a.date)}</time>${modifie && html` · Mis à jour le <time datetime="${a.mise_a_jour}">${dateLisible(a.mise_a_jour)}</time>`}${a.auteur && html` · Par ${PAGES_AUTEURS[a.auteur] ? html`<a href="${PAGES_AUTEURS[a.auteur]}">${a.auteur}</a>` : a.auteur}`}</p>`,
    })}
<div class="blog-article${parties.length >= 3 ? ' blog-article--sommaire' : ''}">
${parties.length >= 3 && html`<nav class="blog-sommaire" aria-labelledby="titre-sommaire">
    <p class="blog-sommaire__titre" id="titre-sommaire">Dans cet article</p>
    <ol class="blog-sommaire__liste">
${parties.map((s) => html`      <li><a href="#${s.id}">${s.texte}</a></li>
`)}    </ol>
</nav>
`}
<div class="blog-corps">
${a.image && html`<figure class="blog-corps__visuel"><img src="${a.image}" alt="${a.image_alt || ''}"${a.dimensions && html` width="${a.dimensions.l}" height="${a.dimensions.h}"`}></figure>
`}${brut(a.corps)}
<p class="blog-retour"><a href="/blog"><span aria-hidden="true">←</span> Tous les articles</a></p>
</div>
</div>
</article>
<section class="cta-final" aria-label="Contact AYTIS">
  <div class="cta-final__inner">
    <h2 class="cta-final__title">Votre projet a ses propres complexités.<br>Parlons-en.</h2>
    <p class="cta-final__sub">Prenons le temps de comprendre votre contexte avant d’envisager quoi que ce soit.</p>
    <div class="cta-final__actions">
      <a href="/contact" class="btn btn--pd">Parlons de votre projet</a>
      <a href="/approche" class="btn btn--s">Découvrir notre approche</a>
    </div>
  </div>
</section>`,
  });
}

export function page404(ctx) {
  return page({
    ...ctx,
    demo: false,
    indexable: false,
    titre: 'Page introuvable | AYTIS',
    description: 'La page demandée n’existe pas ou n’est plus en ligne.',
    contenu: html`${heros({
      surtitre: 'Erreur 404',
      titre: 'Cette page est introuvable.',
      chapo: 'L’adresse est peut-être erronée, ou la page n’est plus en ligne.',
      pied: html`<p class="blog-hero__actions"><a href="/" class="btn btn--pd">Retour à l’accueil</a> <a href="/blog" class="btn btn--s">Voir le blog</a> <a href="/contact" class="btn btn--s">Nous contacter</a></p>`,
    })}`,
  });
}
