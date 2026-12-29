---
titre: "Et si vous pouviez essayer votre futur logiciel avant de le développer ?"
titre_seo: "Avec l’IA, essayez votre logiciel avant de le développer"
description: "Un prototype interactif permet de voir et d’essayer un logiciel avant de le développer. Ce que l’IA change dans l’AMOA, avec un cas d’usage concret."
date: 2026-12-28
auteur: "Yassine Bourri"
position: 2
en_ligne: true
---

Dans beaucoup de projets, les utilisateurs découvrent leur logiciel au moment de la recette, c’est-à-dire pendant les tests qui précèdent la mise en service. Ils ont pourtant relu et validé les spécifications plusieurs mois auparavant. Si un écran ne correspond pas à leur travail, il faut alors revenir sur un développement déjà terminé.

L’intelligence artificielle permet de procéder autrement. Avec son aide, l’AMOA (assistance à maîtrise d’ouvrage), qui fait le lien entre les métiers et les équipes informatiques, peut produire un prototype que les utilisateurs voient et manipulent avant le début des développements.

Voici ce que cette démarche apporte, le rôle que chacun y joue et un cas d’usage pour la comprendre.

## Relire un document ne suffit pas

Les spécifications restent indispensables : elles fixent les décisions et servent de référence à toute l’équipe. Elles demandent cependant un effort d’imagination. À partir d’un même texte, chacun se représente un écran différent, et personne ne s’en aperçoit avant de voir le résultat.

La maquette améliore déjà les choses, puisqu’elle montre l’organisation de l’écran. Mais elle reste une image figée. On y voit un bouton sans savoir ce qui se passe quand on appuie dessus, ou un champ à remplir sans connaître le message affiché en cas d’erreur. C’est pourtant souvent dans ces détails que se cachent les règles oubliées.

## Voir l’écran et s’en servir

C’est le premier intérêt du prototype : il permet de visualiser l’écran tel qu’il fonctionnera, et non une simple maquette. L’utilisateur saisit des informations, choisit une option, passe à l’étape suivante et voit l’écran réagir. Il n’a plus besoin d’imaginer le futur logiciel, car il peut déjà s’en servir.

Trois autres bénéfices en découlent :

- **Des retours plus précis.** L’utilisateur ne se contente plus de dire que l’écran lui convient. Il explique ce qui lui manque, ce qui le ralentit ou ce qu’il ne comprend pas.
- **Des règles vérifiées en situation.** Les contrôles, les messages et les cas particuliers sont essayés avec des exemples proches du travail quotidien.
- **Une compréhension commune.** Le métier, l’AMOA et les développeurs regardent le même écran et parlent enfin de la même chose.

Le prototype ne remplace pas pour autant les spécifications. La [User Story](/expertises#exp-3) décrit le besoin, les règles, les contrôles et les critères d’acceptation. Le prototype les rend visibles et permet de les vérifier.

## Ce que l’IA change dans l’AMOA

Créer un prototype interactif demandait beaucoup de temps et des compétences en développement. On le réservait donc souvent à quelques écrans. Aujourd’hui, à partir de User Stories bien rédigées, l’IA peut en produire une première version bien plus rapidement.

Son apport ne s’arrête pas là. Dans notre pratique, nous l’utilisons tout au long de la [conception](/approche#etape-concevoir) : pour synthétiser les ateliers, préparer les User Stories, repérer les cas oubliés ou présenter les fonctionnalités sur une carte interactive, qui aide à choisir la première version du logiciel. À chaque étape, elle fait gagner du temps et améliore la qualité des livrables.

Ces résultats dépendent toutefois de ce qu’on lui confie. Lorsqu’une information manque, l’IA peut inventer une règle qui semble logique, mais que personne n’a décidée. Il faut donc lui fournir des informations fiables et relire attentivement ce qu’elle produit.

Une [petite expérience publiée en 2026](https://arxiv.org/abs/2606.24060) va dans ce sens. Les documents les mieux notés partaient d’une discussion entre plusieurs personnes, que l’IA mettait ensuite en forme. L’étude ne portait que sur six participants, mais elle rappelle l’essentiel : un bon résultat commence par un bon échange.

## Le rôle de chacun

L’IA prépare et propose, mais ce sont les personnes qui donnent au prototype sa valeur. Selon l’organisation, une même personne peut tenir plusieurs rôles.

- **Le métier** connaît la réalité du travail. Il essaie les écrans avec ses propres situations et confirme les règles.
- **Le Product Owner, ou responsable produit,** fixe les priorités et décide de ce qui entre dans la première version.
- **L’AMOA** écoute, pose les bonnes questions et aide les participants à se mettre d’accord. Elle contrôle aussi ce que l’IA produit et tient les spécifications à jour.
- **L’équipe de développement** vérifie le code, et surtout le respect du dossier d’architecture technique (DAT), qui fixe les choix techniques du projet.

L’ordre est important. Le métier valide d’abord le fonctionnement avec l’AMOA. Les développeurs contrôlent ensuite le code, puis reprennent le prototype avec ses composants et ses comportements.

Cette reprise demande de la rigueur. Un guide du gouvernement britannique déconseille de [copier simplement le code d’un prototype](https://www.gov.uk/service-manual/design/making-prototypes) dans le logiciel final. Les agences française et allemande de cybersécurité rappellent, elles aussi, que [l’IA ne remplace pas des développeurs expérimentés](https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/KI/ANSSI_BSI_AI_Coding_Assistants.pdf?__blob=publicationFile&v=7).

Nous recommandons donc de respecter le DAT dès la création du prototype, de n’y utiliser que des données fictives et de contrôler la sécurité du code avant de le reprendre.

## Cas d’usage : déclarer un sinistre

*Cet exemple est fictif.*

**Le besoin.** Un assureur souhaite que ses clients puissent déclarer un dégât des eaux depuis leur téléphone. Il veut simplifier leur démarche et recevoir des dossiers complets.

**La règle prévue.** L’équipe décide de rendre obligatoires les photos des dégâts et le devis de réparation. À la relecture, cette règle paraît logique et tout le monde l’approuve.

**Ce que le prototype révèle.** Pendant un atelier, une gestionnaire de sinistres se met à la place d’un client qui vient de découvrir une fuite. Elle décrit les dégâts et ajoute ses photos. L’écran lui demande ensuite un devis et l’empêche de continuer. Elle réagit aussitôt : quelques heures après une fuite, le client n’a pas encore vu d’artisan. Il ne pourrait donc pas déclarer son sinistre.

**La décision.** Les participants choisissent de rendre le devis facultatif au moment de la déclaration. Le client pourra l’ajouter plus tard et recevra un rappel. Le prototype est modifié pendant l’atelier, puis la gestionnaire refait l’essai jusqu’au bout.

**La mise à jour.** L’IA dresse la liste de ce qui doit évoluer : la User Story, le message affiché au client, les tests et le rappel à prévoir. Elle propose aussi une nouvelle version de la User Story. Le consultant AMOA la contrôle, la valide et la reporte dans l’outil de suivi du projet.

La règle a ainsi été corrigée avant le début des développements. L’IA a permis d’aller vite, mais c’est l’expérience de la gestionnaire qui a révélé le problème.

## Ce qu’il faut retenir

Un prototype interactif permet de voir l’écran, de l’utiliser et de corriger les règles pendant qu’il est encore facile de le faire. L’IA rend cette démarche accessible à davantage de projets. Sa réussite repose sur l’écoute du métier, l’expérience de l’AMOA et le contrôle des développeurs.

Les effets se retrouvent dans l’équilibre du projet. À budget constant, nous constatons un périmètre plus large, une meilleure qualité avant le développement et des livrables produits plus vite.

Pour commencer, choisissez un seul processus et deux ou trois écrans importants. Faites-les essayer par les personnes qui les utiliseront, puis notez chaque question à laquelle vos documents ne répondent pas. Vous saurez ce qu’il reste à clarifier avant de développer.

Si le besoin lui-même reste flou, commencez par vérifier que votre projet est [vraiment compris de tous](/blog/projet-informatique-mal-cadre). Et si vous souhaitez essayer cette démarche sur l’un de vos projets, [parlons-en](/contact).

## Sources

Sources consultées le 28 décembre 2026.

1. M. Salgado Neto et al., *Collaborative and AI-Supported Requirements Elicitation: An Empirical Study*, 23 juin 2026. [Article](https://arxiv.org/abs/2606.24060)
2. GOV.UK, *Making prototypes*, 18 octobre 2016. [Guide](https://www.gov.uk/service-manual/design/making-prototypes)
3. ANSSI et BSI, *AI Coding Assistants*, septembre 2024. [Guide](https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/KI/ANSSI_BSI_AI_Coding_Assistants.pdf?__blob=publicationFile&v=7)
