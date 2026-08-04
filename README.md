# AYTIS — Site web

Site officiel d'AYTIS — Comprendre · Structurer · Concevoir.

**Domaine de production :** https://www.aytis.fr

## Structure

Site statique : 8 pages HTML autonomes (HTML/CSS/JS inline, sans framework ni dépendance externe, sans étape de build).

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
```

## Déploiement

Ce dépôt est connecté à Hostinger via hPanel → Sites web → Gérer → Git.
Chaque `push` sur la branche principale redéploie automatiquement le site
dans `public_html` — aucune étape de build n'est nécessaire (site 100% statique).

## Domaines

- **Principal :** aytis.fr (ce dépôt)
- **cabinet-aytis.fr** et **cabinet-aytis.com** : redirections 301 vers aytis.fr
  (protection de marque, pas de contenu propre)

## Éléments à compléter après déploiement

- [ ] Favicon et logo définitifs (`/assets/`)
- [ ] Image Open Graph finale 1200×630px (`/assets/og-image.jpg`)
- [ ] Numéro de téléphone et URL LinkedIn dans les données structurées JSON-LD
  (pages `index.html` et `fondateur.html`)
- [ ] Redirection e-mail contact@aytis.fr vers la boîte de réception réelle

## Historique

Site conçu et développé avec Claude (Anthropic). Documentation complète du
projet (cadrage, design system, développement, tests, SEO, recette) disponible
dans la synthèse globale du projet fournie séparément.
