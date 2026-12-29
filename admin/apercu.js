// Aperçu dans l'administration : mêmes classes et même feuille de style que la page publique.
/* global CMS, html */
(function () {
  function dateLisible(valeur) {
    var d = new Date(String(valeur || '').slice(0, 10) + 'T00:00:00Z');
    return isNaN(d) ? '' : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }
  // Police du site, comme sur les pages publiques.
  CMS.registerPreviewStyle([[400, 'Regular'], [500, 'Medium']].map(function (p) {
    return '@font-face{font-family:"JetBrains Mono";font-weight:' + p[0] + ';src:url("' + location.origin + '/assets/fonts/JetBrainsMono-' + p[1] + '.woff2") format("woff2")}';
  }).join(''), { raw: true });
  CMS.registerPreviewStyle('/assets/blog/blog.css?v=3606cd735e');
  CMS.registerPreviewTemplate('articles', function (props) {
    var a = props.data;
    var image = a.image && props.getAsset(a.image);
    // Même règle que le site : un sommaire dès trois « Titre 2 », sans la partie « Sources ».
    var parties = (String(a.body || '').replace(/^(```|~~~)[\s\S]*?^\1/gm, '').match(/^##[ \t]+.+$/gm) || [])
      .map(function (l) { return l.replace(/^##[ \t]+/, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`\\]/g, '').trim(); })
      .filter(function (t) { return t && t !== 'Sources'; });
    var maj = a.mise_a_jour && a.mise_a_jour !== a.date;
    return html`<article lang="fr">
      ${a.en_ligne === false && html`<p class="blog-demo">Hors ligne : cet article ne sera pas visible sur le site</p>`}
      <section class="blog-hero"><div class="blog-hero__inner">
        <h1 class="blog-hero__title">${a.titre || 'Titre de l’article'}</h1>
        <p class="blog-hero__sub">${a.description}</p>
        <p class="blog-hero__meta">Publié le ${dateLisible(a.date)}${maj ? ' · Mis à jour le ' + dateLisible(a.mise_a_jour) : ''}${a.auteur ? ' · Par ' + a.auteur : ''}</p>
      </div></section>
      <div class=${'blog-article' + (parties.length >= 3 ? ' blog-article--sommaire' : '')}>
      ${parties.length >= 3 && html`<nav class="blog-sommaire">
        <p class="blog-sommaire__titre">Dans cet article</p>
        <ol class="blog-sommaire__liste">${parties.map(function (t) { return html`<li><a>${t}</a></li>`; })}</ol>
      </nav>`}
      <div class="blog-corps">
        ${image && html`<figure class="blog-corps__visuel"><img src=${image.url} alt=${a.image_alt || ''} /></figure>`}
        ${props.renderField('body')}
      </div>
      </div>
    </article>`;
  });
})();
