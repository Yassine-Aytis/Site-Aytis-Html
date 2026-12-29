# AYTIS — Site web

Site officiel d'AYTIS — Comprendre · Structurer · Concevoir.

**Domaine de production :** https://www.aytis.fr *(en ligne, déployé et fonctionnel)*

## Structure

Site statique : 8 pages HTML autonomes (HTML/CSS/JS inline, sans framework) et un Blog dont les pages sont
générées à partir de textes Markdown.

```
index.html                      Accueil
approche.html                   La méthode AYTIS
expertises.html                 Les 5 domaines d'intervention
cas-clients.html                Références clients détaillées
fondateur.html                  Parcours du fondateur
contact.html                    Formulaire et moyens de contact
mentions-legales.html           Mentions légales
politique-confidentialite.html  Politique de confidentialité (RGPD)
sitemap.xml                     Plan du site pour les moteurs de recherche
robots.txt                      Directives d'indexation
assets/                         Favicon, icône Apple, image de partage Open Graph
content/blog/                   Textes des articles
admin/                          Outil de rédaction (https://www.aytis.fr/admin/)
outils/blog/                    Générateur et contrôles du Blog
```

## Déploiement

Ce dépôt est connecté à Hostinger via hPanel → Sites web → Gérer → Git,
avec déploiement automatique activé : chaque mise à jour de la branche `main`
redéploie le site dans `public_html`.

- **`redaction`** : la branche de travail (pages, textes des articles, générateur).
  Toute modification du site se fait ici.
- **`main`** : le site fini, écrit par GitHub Actions après contrôle. **Ne pas la modifier
  à la main** : la publication suivante s'arrêterait pour ne rien effacer.
- **`essai-blog`** et **`essai-site`** : même mécanisme pour le site d'essai.

Tout envoi sur `redaction` met donc le vrai site à jour.

## Domaines

- **Principal :** aytis.fr → redirection 301 vers **www.aytis.fr** (version canonique)
- **cabinet-aytis.fr** et **cabinet-aytis.com** : redirections 301 vers www.aytis.fr
  (protection de marque, aucun contenu propre)
- SSL actif et forcé sur l'ensemble des domaines

## E-mail

`contact@aytis.fr` est actif, avec enregistrements DNS MX / SPF / DKIM / DMARC
correctement configurés. Une règle de transfert redirige automatiquement
chaque message vers la boîte de réception réelle.

## Formulaire de contact

Le formulaire de la page `contact.html` est connecté à Formspree
(endpoint `https://formspree.io/f/mljrerpr`) via un envoi asynchrone (`fetch`).
Les soumissions sont fonctionnelles et livrées par e-mail.

## SEO

- Balises `title`, `meta description`, `canonical`, Open Graph et Twitter Card
  en place et uniques sur les 8 pages
- Données structurées JSON-LD :
  - `ProfessionalService` + `WebSite` sur `index.html`
  - `Person` sur `fondateur.html`
- `sitemap.xml` soumis à Google Search Console, propriété vérifiée,
  indexation demandée page par page
- Favicon et image Open Graph (`assets/og-image.jpg`) en place et fonctionnels

## Éléments encore ouverts (non bloquants)

- [ ] URL LinkedIn à ajouter dans le champ `sameAs` des données structurées
  (`index.html` et `fondateur.html`) — en attente pour le prochain chantier
  de SEO de positionnement
- [ ] reCAPTCHA sur le formulaire de contact, à ajouter uniquement si du
  spam réel devait apparaître (Formspree filtre déjà automatiquement)

## Historique

Site conçu, développé et déployé avec Claude (Anthropic), du cadrage initial
jusqu'à la mise en production. Documentation complète du projet (cadrage,
design system, développement, tests, SEO, recette, déploiement) disponible
dans la synthèse globale du projet fournie séparément.
