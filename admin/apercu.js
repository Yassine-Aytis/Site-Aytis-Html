// Aperçu dans l'administration : mêmes classes et même feuille de style que la page publique.
/* global CMS, html */
(function () {
  function dateLisible(valeur) {
    var d = new Date(String(valeur || '').slice(0, 10) + 'T00:00:00Z');
    return isNaN(d) ? '' : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }
  CMS.registerPreviewStyle('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap');
  CMS.registerPreviewStyle('/assets/blog/blog.css');
  CMS.registerPreviewTemplate('articles', function (props) {
    var a = props.data;
    var image = a.image && props.getAsset(a.image);
    var maj = a.mise_a_jour && a.mise_a_jour !== a.date;
    return html`<article lang="fr">
      ${a.en_ligne === false && html`<p class="blog-demo">Hors ligne : cet article ne sera pas visible sur le site</p>`}
      <section class="blog-hero"><div class="blog-hero__inner">
        <h1 class="blog-hero__title">${a.titre || 'Titre de l’article'}</h1>
        <p class="blog-hero__sub">${a.description}</p>
        <p class="blog-hero__meta">Publié le ${dateLisible(a.date)}${maj ? ' · Mis à jour le ' + dateLisible(a.mise_a_jour) : ''}${a.auteur ? ' · Par ' + a.auteur : ''}</p>
      </div></section>
      <div class="blog-corps">
        ${image && html`<figure class="blog-corps__visuel"><img src=${image.url} alt=${a.image_alt || ''} /></figure>`}
        ${props.renderField('body')}
      </div>
    </article>`;
  });
})();
