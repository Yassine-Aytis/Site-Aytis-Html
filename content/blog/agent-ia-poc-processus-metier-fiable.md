---
titre: "L’agent IA a réussi sa démonstration. Que peut-on vraiment lui confier ?"
titre_seo: "Agent IA : que lui confier après une démonstration réussie ?"
description: "Avant de confier un processus à un agent IA, fixez son rôle, ses limites et le moment où il s’arrête. La méthode, avec un cas d’usage sur les factures."
date: 2026-12-29
auteur: "Yassine Bourri"
position: 3
en_ligne: true
---

En démonstration, un agent IA impressionne facilement. Il lit des documents, consulte un logiciel, prépare une réponse et semble prêt à travailler dès le lendemain. Mais avant de l’utiliser tous les jours, il faut répondre à plusieurs questions. Que peut-il faire seul ? Que se passe-t-il s’il se trompe ? Qui est responsable du résultat ?

Un agent IA est un programme qui s’appuie sur l’intelligence artificielle pour [choisir des actions et les enchaîner](https://www.conseil-ia-numerique.fr/files/uploads/2026/IA%20agentique%20CIANum_all.pdf), avec ou sans validation humaine. Un assistant répond à une question. Un agent, lui, peut agir directement dans vos logiciels. Son rôle doit donc être défini avec autant de soin que celui d’un nouveau collaborateur.

Voici les décisions à prendre avant de lui confier une partie de votre activité, puis un cas d’usage pour les illustrer.

## Une démonstration ne suffit pas

Une démonstration, souvent appelée POC, prouve que l’agent peut réussir une tâche dans des conditions favorables. Au quotidien, il recevra aussi des documents incomplets, des demandes mal formulées et des informations contradictoires.

Il peut même [agir différemment face à deux demandes identiques](https://www.cyber.gc.ca/fr/orientation/adoption-prudente-lia-agentive), comme le rappellent les agences de cybersécurité de cinq pays, dont le Canada, les États-Unis et le Royaume-Uni. Une [étude de l’université de Princeton](https://arxiv.org/abs/2602.16666), menée sur quinze modèles d’IA, montre d’ailleurs que leur fiabilité progresse moins vite que leurs capacités.

Avant de confier un vrai travail à un agent, il faut donc vérifier qu’il réussit régulièrement et qu’il réagit bien lorsque la situation sort de l’ordinaire.

## L’AMOA, encore plus essentielle

Dans un projet classique, le logiciel applique les règles prévues. Avec un agent IA, une partie des choix se fait pendant l’utilisation. Un oubli dans le besoin peut donc devenir une action bien réelle : un message envoyé, une donnée modifiée, une commande passée.

C’est pourquoi le rôle de l’AMOA (assistance à maîtrise d’ouvrage), qui fait le lien entre les métiers et les équipes informatiques, grandit sur trois points décisifs :

- **Le périmètre.** Elle précise avec le métier ce que l’agent prend en charge et ce qui reste en dehors.
- **Les responsabilités.** Elle s’assure que l’on sait qui valide, qui surveille et qui répond en cas d’erreur.
- **Les risques.** Elle cherche avec les équipes ce qui peut mal se passer, puis traduit chaque risque en règle, en limite ou en cas de test.

Elle ne travaille pas seule. Le métier apporte sa connaissance du terrain, le responsable produit fixe les priorités, la sécurité informatique évalue les menaces et les développeurs mettent en place les protections. L’AMOA relie ces expertises et veille à ce qu’aucune question importante ne reste sans réponse.

## Commencer par le besoin

« Mettre en place un agent IA » n’est pas un objectif. Il faut d’abord savoir quel problème on veut résoudre, pour qui, et comment on mesurera l’amélioration.

Pour y répondre, l’AMOA observe le [processus actuel](/approche#etape-structurer), échange avec les personnes qui le réalisent et comprend ce qui leur fait perdre du temps. Elle vérifie ensuite qu’un agent est bien la bonne réponse :

- **Une règle automatique suffit** lorsque les conditions sont connues et que le résultat doit toujours être le même.
- **Un assistant IA convient** lorsqu’une personne pose une question, lit la réponse et décide elle-même de la suite.
- **Un agent IA devient utile** lorsqu’il faut lire des informations variées, consulter plusieurs logiciels et choisir l’étape suivante selon la situation.

La solution la plus simple est souvent la meilleure, car elle est plus facile à comprendre et à contrôler.

## Fixer ce que l’agent peut faire

L’ANSSI, l’agence française de cybersécurité, recommande de [classer les actions de l’agent en trois catégories](https://messervices.cyber.gouv.fr/documents-guides/anssi_essentiels_ia-agentique_v1.0.pdf) : celles qu’il réalise seul, celles qui demandent l’accord d’une personne et celles qui lui sont interdites.

Pour les répartir, deux questions suffisent. Quelles seraient les conséquences d’une erreur ? Peut-on facilement revenir en arrière ? Lire une commande présente peu de risques. Effectuer un paiement est beaucoup plus difficile à corriger.

Il faut aussi prévoir le moment où l’agent doit s’arrêter. Lorsqu’une information manque ou paraît incohérente, il doit le signaler et passer la main à une personne, plutôt que de donner une réponse qui semble juste.

L’AMOA décrit ces règles dans les [User Stories](/expertises#exp-3), avec les contrôles et les critères d’acceptation. L’équipe technique les applique ensuite dans les logiciels, en limitant réellement les accès de l’agent. Lui écrire « ne modifie jamais ce montant » ne suffit pas : il faut que le logiciel l’en empêche.

## Donner les moyens de contrôler

Un agent bien préparé fait gagner du temps et améliore la qualité du travail, car il réunit les informations et signale les écarts. Les décisions importantes restent confiées à une personne, qui connaît le contexte et sait en mesurer les conséquences.

Encore faut-il qu’elle puisse vraiment contrôler. Elle doit voir les documents utilisés, comprendre ce que l’agent propose et avoir le temps de le vérifier. Elle doit surtout pouvoir refuser. À propos des décisions automatisées qui touchent des personnes, la CNIL et le Conseil de l’IA et du numérique rappellent qu’[une validation de pure forme ne suffit pas](https://www.cnil.fr/sites/default/files/2026-07/ia-cianum-cnil.pdf).

L’arrivée d’un agent change également les habitudes de travail. L’AMOA et les managers prennent donc le temps d’expliquer son rôle, d’écouter les inquiétudes et d’adapter l’organisation avec les équipes.

Enfin, un responsable doit être désigné. Il suit les résultats, décide d’élargir ou de réduire le rôle de l’agent et peut l’arrêter à tout moment. L’historique des actions est conservé, afin de comprendre après coup ce que l’agent a fait et qui a validé.

## Cas d’usage : contrôler les factures

*Cet exemple est fictif.*

**Le besoin.** Une entreprise reçoit chaque mois plusieurs centaines de factures de ses fournisseurs, dans des formats différents. Avant de les payer, l’équipe comptable compare chaque facture à la commande et à la livraison. En cas d’écart, elle cherche l’explication dans les échanges avec le fournisseur. Ce travail est long et retarde certains paiements.

**Le travail de l’AMOA.** Avant de construire l’agent, le consultant AMOA réunit la comptabilité, les achats et la sécurité informatique. Il leur pose une question simple : « Quelle erreur aurait les conséquences les plus graves ? » La réponse est immédiate : payer un fraudeur. La règle la plus importante du projet est née : tout changement de coordonnées bancaires bloque le dossier.

**Le rôle de l’agent.** L’agent réunit les documents, les compare et prépare le dossier. Si tout correspond, il le transmet à la comptable pour validation. S’il trouve un écart, il le signale et propose une explication. Il ne peut ni payer une facture, ni modifier les coordonnées bancaires d’un fournisseur.

**Les tests.** Avant la mise en service, l’équipe comptable prépare des factures correctes, incomplètes, reçues en double ou volontairement modifiées. Chaque cas est essayé plusieurs fois, pour s’assurer que l’agent réagit toujours comme prévu.

**Le moment où il s’arrête.** Quelques semaines plus tard, une facture arrive. Le montant est exact et la commande existe, mais les coordonnées bancaires ont changé. L’agent applique la règle : il bloque le dossier et alerte la comptable.

**La décision humaine.** La comptable appelle le fournisseur au numéro qu’elle connaît déjà, et non à celui inscrit sur la facture. Son interlocuteur est formel : il n’a pas changé de banque. Il s’agissait d’une tentative de fraude, et le paiement n’est pas effectué.

L’agent a repéré l’anomalie et la comptable a pris la bonne décision. Mais l’agent ne s’est arrêté que parce que cette règle avait été posée dès le départ, avec l’AMOA et le métier.

## Ce qu’il faut retenir

Une démonstration montre ce qu’un agent sait faire. Pour l’utiliser au quotidien, il faut aussi décider de ce qu’il a le droit de faire, du moment où il s’arrête et de la personne qui répond du résultat.

Avant de le mettre en service, vérifiez ces cinq points :

- le problème à résoudre est clair et l’amélioration attendue est mesurable ;
- les actions permises, soumises à un accord ou interdites sont écrites ;
- les cas difficiles ont été testés plusieurs fois ;
- la personne qui contrôle a le temps et le droit de refuser ;
- un responsable suit l’agent et peut l’arrêter.

Pensez également au cadre juridique. Le RGPD s’applique dès que l’agent traite des données personnelles, et le règlement européen sur l’IA peut ajouter des obligations selon l’usage. Faites vérifier votre projet par un juriste.

La construction de l’agent revient à votre équipe technique ou à votre intégrateur. AYTIS sait mener la partie AMOA de ces projets : cadrer le besoin, définir le rôle et les limites de l’agent, rédiger les User Stories et organiser les tests avec le métier. Si une démonstration vous a convaincu, [parlons de la suite](/contact).

## Sources

Sources consultées le 28 décembre 2026.

1. Conseil de l’IA et du numérique, *Les intelligences artificielles à l’heure de la vague agentique*, février 2026. [Note](https://www.conseil-ia-numerique.fr/files/uploads/2026/IA%20agentique%20CIANum_all.pdf)
2. Centre canadien pour la cybersécurité et agences partenaires, *Adoption prudente de l’IA agentive*, 2026. [Guide](https://www.cyber.gc.ca/fr/orientation/adoption-prudente-lia-agentive)
3. S. Rabanser et al., *Towards a Science of AI Agent Reliability*, version du 2 juin 2026. [Article](https://arxiv.org/abs/2602.16666)
4. ANSSI, *Les Essentiels : Sécuriser un système IA agentique*, octobre 2026. [Guide](https://messervices.cyber.gouv.fr/documents-guides/anssi_essentiels_ia-agentique_v1.0.pdf)
5. CNIL et Conseil de l’IA et du numérique, *IA agentique et protection des données personnelles*, juillet 2026. [Note](https://www.cnil.fr/sites/default/files/2026-07/ia-cianum-cnil.pdf)
