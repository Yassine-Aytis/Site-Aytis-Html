---
titre: "Votre projet informatique est validé. Mais est-il vraiment compris ?"
titre_seo: "Projet informatique validé, mais est-il vraiment compris ?"
description: "Un cahier des charges validé ne prouve pas que tout le monde a compris le même projet. La méthode, un cas d’usage et les questions à poser en réunion."
date: 2026-12-29
auteur: "Yassine Bourri"
position: 1
en_ligne: true
---

Le cahier des charges est signé, le budget est accordé et l’équipe attend le feu vert. Tout semble prêt. Pourtant, quelques mois plus tard, la direction découvre un logiciel qui ne répond pas vraiment à ses attentes, et les utilisateurs continuent de travailler avec leurs tableurs.

Dans cette situation, personne n’a forcément commis d’erreur. Chacun a validé le même document, mais en a compris une version différente. Avant de lancer les développements, il faut donc se poser deux questions. Avons-nous tous compris le même projet ? Sommes-nous prêts à le construire ?

Voici comment y répondre, avec un cas d’usage pour illustrer la démarche.

## Validé ne veut pas dire compris

Une validation confirme qu’un document a été relu et accepté. Elle ne garantit pas que la direction, les métiers et l’équipe informatique lui donnent le même sens. Des expressions comme « simplifier les démarches » ou « améliorer le suivi » mettent facilement tout le monde d’accord, car chacun peut y voir ses propres attentes.

Le problème est courant. Dans [une étude menée auprès de 228 organisations](https://arxiv.org/abs/1611.10288) de dix pays, les demandes incomplètes ou cachées arrivent en tête des difficultés rencontrées pour définir les besoins.

Un objectif clair ne suffit pas non plus, si les règles restent à écrire. Le logiciel Louvois, par exemple, devait gérer la paie des militaires avec un seul outil. Selon la Cour des comptes, [les règles de calcul n’ont jamais été décrites en détail](https://www.vie-publique.fr/files/rapport/pdf/276699.pdf). Les erreurs ont été évaluées à 465 millions d’euros pour la seule année 2012, même si d’autres causes, humaines et techniques, ont aussi joué.

Il faut donc avancer dans l’ordre : comprendre ensemble, puis préciser.

## Comprendre le projet ensemble

La première étape consiste à réunir les personnes concernées autour de quelques questions simples. À quoi sert le projet ? À qui s’adresse-t-il ? Quels besoins doit-il couvrir ? Quels gains en attend-on ? Quelles contraintes doit-il respecter ?

AYTIS rassemble les réponses dans un Vision Board, un support de synthèse adapté du [modèle de Roman Pichler](https://www.romanpichler.com/blog/the-product-vision-board/). La vision [se construit avec les participants](/approche#etape-comprendre), se partage avec ceux qui n’étaient pas présents, puis se valide. Comme elle tient en peu de mots, les désaccords apparaissent plus facilement.

Les gains attendus méritent une attention particulière. « Améliorer le service » ne se mesure pas. « Réduire de moitié le délai de réponse en six mois » se vérifie, à condition de connaître le délai actuel.

Une note de cadrage complète ensuite cette vision. Elle présente le budget, les risques, les solutions possibles et les grandes étapes, afin que la direction puisse décider en connaissance de cause.

## Partir du terrain

Une fois la vision partagée, on est souvent tenté de dresser la liste des écrans. L’AMOA (assistance à maîtrise d’ouvrage), qui fait le lien entre les métiers et les équipes informatiques, préfère partir des utilisateurs. Elle avance ensuite par étapes, et chacune prépare la suivante.

1. **Les personas.** Chaque profil d’utilisateur est décrit avec ses besoins, ses objectifs et ses difficultés.
2. **Les parcours.** Pour chaque processus concerné, on décrit le travail tel qu’il se fait aujourd’hui, du début à la fin.
3. **Les irritants et les évolutions.** On relève ce qui bloque ou fait perdre du temps, puis on cherche avec le métier comment l’améliorer.
4. **La story map.** Les améliorations deviennent des fonctionnalités, rangées dans l’ordre du travail. Cette carte aide à choisir la [première version utile du logiciel](/approche#etape-structurer), appelée MVP.
5. **Le DAF, ou dossier d’architecture fonctionnelle.** Il donne la vue d’ensemble : les grandes fonctions, les données et les règles communes.
6. **Les User Stories.** Elles contiennent l’essentiel des [spécifications détaillées](/expertises#exp-3) : le besoin, les règles, les contrôles, les messages et les cas particuliers.
7. **Le prototype.** Produit avec l’IA à partir des User Stories, il permet au métier d’essayer les écrans et de valider les règles. Les développeurs vérifient ensuite le code et le respect de l’architecture technique.

À la fin de ce parcours, les développeurs savent ce qu’ils doivent construire et les testeurs savent ce qu’ils doivent vérifier.

Il n’est pas nécessaire de tout terminer avant de commencer à développer. Nous avançons processus par processus : la vision couvre l’ensemble du projet, tandis que le détail se prépare au fur et à mesure. Cette démarche convient aussi bien à un projet agile qu’à un cycle en V.

## Le rôle de l’IA et de l’AMOA

Dans notre pratique, l’IA nous aide à chaque étape, à partir de nos propres modèles de documents. Elle prépare les questions d’un atelier, propose une première version des documents, repère les contradictions et signale les oublis. Elle fait gagner du temps et améliore la qualité des livrables.

Mais un document bien présenté peut cacher un désaccord. C’est là que l’expérience de l’AMOA fait la différence. Elle met les utilisateurs en confiance, remarque une hésitation et pose la question que personne n’osait poser. Elle aide aussi des services aux priorités différentes à construire une décision commune.

[Le temps gagné grâce à l’IA](/blog/ia-amoa-besoin-user-stories-recette) peut ainsi être consacré à l’essentiel : écouter, échanger et observer le travail sur le terrain. 

## Cas d’usage : prendre rendez-vous

*Cet exemple est fictif.*

**Le projet validé.** Un réseau de centres de santé veut « permettre aux patients de prendre rendez-vous en ligne ». La phrase est claire, le budget est accordé et tout le monde approuve.

**Ce que chacun a compris.** Avant de lancer les développements, le consultant AMOA rencontre séparément les personnes concernées. La direction souhaite remplir les créneaux restés libres. Les secrétaires espèrent recevoir moins d’appels. Les médecins veulent garder la maîtrise de leur agenda.

**Le désaccord caché.** Ces attentes sont toutes légitimes, mais elles ne conduisent pas au même logiciel. Si tous les créneaux sont ouverts en ligne, les médecins ne peuvent plus garder de place pour les urgences. Si trop peu de créneaux sont proposés, les patients continueront d’appeler.

**La vision commune.** Réunis en atelier, les participants se mettent d’accord : « Un patient peut prendre rendez-vous à toute heure, sur les créneaux que chaque médecin choisit d’ouvrir. » Ils fixent aussi un objectif mesurable : réduire d’un tiers, en six mois, les appels liés aux rendez-vous.

**Ce que montre le terrain.** Le consultant AMOA suit ensuite le parcours d’une secrétaire. Il découvre que la plupart des appels ne servent pas à prendre un rendez-vous, mais à le déplacer. Cet irritant change les priorités : la modification en ligne, d’abord prévue pour plus tard, entre dans le MVP.

**Les règles.** Les User Stories précisent alors le fonctionnement. Jusqu’à quand un patient peut-il déplacer son rendez-vous ? Qui le prévient si le médecin est absent ? Les équipes essaient les réponses dans un prototype, avant le début des développements.

Sans ce travail, le projet aurait livré un logiciel conforme au document validé, mais les secrétaires auraient continué à répondre au téléphone.

## Les questions à poser en réunion

Pour savoir si un projet est vraiment compris, le plus simple est de poser quelques questions directes. Voici celles que nous vous conseillons. Chacun peut les poser, quel que soit son rôle dans le projet.

### Sur l’objectif

- Quel problème aura disparu le jour où le logiciel sera en service ?
- Dans six mois, à quel résultat verrons-nous que le projet est réussi ?
- Si le budget ou le délai diminue, à quoi renonçons-nous en premier ?

### Sur l’organisation

- Qui tranche si deux services ne sont pas d’accord ?
- Quelle décision nous bloque aujourd’hui, et qui doit la prendre ?
- Les utilisateurs ont-ils du temps réservé pour les ateliers et les tests ?

### Sur le travail réel et les règles

- Avons-nous vu les utilisateurs travailler, ou seulement lu ce qu’on nous en a dit ?
- D’où vient cette règle, et est-elle encore utile ?
- Que se passe-t-il en cas d’absence, d’erreur ou d’annulation ?

Si une question reste sans réponse, vous venez de trouver le prochain sujet à traiter. Mieux vaut le découvrir en réunion que pendant les tests.

Et si vous souhaitez un regard extérieur sur votre projet, [parlons-en](/contact).

## Sources

Sources consultées le 28 décembre 2026.

1. D. Méndez Fernández et al., *Naming the Pain in Requirements Engineering*, 2016. [Article](https://arxiv.org/abs/1611.10288)
2. Cour des comptes, *La conduite des grands projets numériques de l’État*, juillet 2020, p. 18 et 19. [Rapport](https://www.vie-publique.fr/files/rapport/pdf/276699.pdf)
3. Roman Pichler, *The Product Vision Board*, sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). [Article](https://www.romanpichler.com/blog/the-product-vision-board/). Le Vision Board d’AYTIS en est une adaptation : contraintes ajoutées, besoins par métier, gains pour le métier et la direction informatique.
