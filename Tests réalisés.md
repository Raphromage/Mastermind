# Test — Journal des tests du Mastermind

Référence des règles : **code-couleurs-1.0**.

Ce fichier consigne les tests réalisés, leurs conditions et les résultats observés. Chaque nouvelle session de test doit être ajoutée à la suite, avec sa date, la version testée, les manipulations, le résultat attendu, le résultat observé et les anomalies éventuelles.

## 11 novembre 2026 — Création du jeu

### Tests automatisés du moteur

Exécution locale : `node mastermind/check-rules.cjs`.

| Cas testé | Résultat attendu et vérifié |
| --- | --- |
| Secret rouge – bleu – vert – jaune ; proposition rouge – vert – bleu – orange | 1 bien placée et 2 mal placées. |
| Secret rouge – rouge – bleu – vert ; proposition rouge – rouge – rouge – rouge | 2 bien placées et 0 mal placée ; les rouges supplémentaires ne comptent pas. |
| Proposition vide, trop courte, avec une position vide ou une couleur interdite | Refus avec explication ; aucun essai consommé et historique inchangé. |
| Secret avant la fin de partie | Non révélé par le moteur. |
| Neuf propositions incorrectes puis le bon code au dixième essai | Victoire au dixième essai. |
| Dix propositions incorrectes | Défaite au dixième essai. |
| Proposition après victoire ou défaite | Refus ; historique inchangé. |
| Création d’une nouvelle partie | Historique vide et nouveau code généré. |
| Calcul des indices sur 6 561 paires de codes | Résultats identiques à un calcul indépendant fondé sur le nombre d’occurrences de chaque couleur. |

Les 6 561 comparaisons couvrent tous les couples de codes de quatre positions utilisant trois couleurs ; elles ne constituent pas une exploration exhaustive des six couleurs.

**Bilan : tous les tests automatisés exécutés ont réussi.**

### Essai dans le navigateur local

- Une proposition vide a été refusée avec une explication, sans consommer d’essai.
- La proposition rouge – bleu – vert – jaune a été validée.
- Le compteur est passé à 1 / 10 ; la proposition et ses indices sont apparus dans l’historique.
- Résultat observé pour cette proposition : 2 bien placées et 0 mal placée.
- L’affichage du jeu a été contrôlé visuellement.

**Bilan : aucune anomalie observée sur ces manipulations.**

## 11 novembre 2026 — Vérification de la publication

- Dépôt renommé en **Raphromage/Mastermind**.
- Fichier `index.html` publié identique au fichier local du Mastermind.
- Version du jeu publiée : commit `323272f5a494f60d74b896091f527ff48b3fe8f0`.
- Adresse vérifiée : [Mastermind sur GitHub Pages](https://raphromage.github.io/Mastermind/).
- Après le déploiement, la page affiche « Mastermind », les quatre sélecteurs de couleur, le compteur 0 / 10, l’historique vide et l’annexe des règles.

**Bilan : publication du Mastermind vérifiée.**

## 19 novembre 2026 — Test du jeu publié

### Vérification du moteur

Le fichier local testé a été comparé au fichier `index.html` de la branche `main` sur GitHub : contenus identiques. La suite automatisée décrite ci-dessus a ensuite été relancée.

**Résultat : tous les cas ont réussi, dont les 6 561 comparaisons des indices et la victoire au dixième essai.**

### Partie de test dans le navigateur

Site : [https://raphromage.github.io/Mastermind/](https://raphromage.github.io/Mastermind/).

| Étape | Action | Résultat observé |
| --- | --- | --- |
| 1 | Ouvrir le jeu | Code caché, quatre positions vides, compteur 0 / 10 et historique vide. |
| 2 | Valider sans choisir de couleurs | Message « Proposition incomplète : choisissez les quatre couleurs avant de valider. » ; compteur et historique inchangés. |
| 3 | Choisir rouge aux quatre positions et valider | Proposition acceptée ; compteur 1 / 10 ; indice 0 bien placée et 0 mal placée. |
| 4 | Valider neuf fois supplémentaires la même proposition | Dix propositions enregistrées ; compteur 10 / 10 ; défaite annoncée. |
| 5 | Examiner la fin de partie | Secret révélé : jaune – jaune – violet – orange. Les quatre sélecteurs et le bouton de validation sont désactivés. |
| 6 | Cliquer sur « Nouvelle partie » | Compteur 0 / 10 ; historique effacé ; sélections remises à « Choisir… » ; code de nouveau caché ; validation réactivée. |

**Bilan : aucune anomalie détectée dans les cas exécutés.**

### Limites de cette session

- La victoire au dixième essai et le refus des couleurs interdites ont été vérifiés par le moteur automatisé, pas par une partie gagnante dans le navigateur.
- Le contrôle ne couvre pas tous les navigateurs, toutes les tailles d’écran, ni un audit complet d’accessibilité.

## Format pour les prochaines sessions

Pour chaque nouvelle partie ou série de tests, ajouter une entrée datée contenant :

- Version ou commit testé et environnement utilisé.
- Actions et propositions effectuées.
- Résultats attendus puis observés.
- Statut : réussi, échec ou non testé.
- Anomalies constatées et éventuelles corrections à vérifier.

## 20 novembre 2026 — Secret imposé rouge–rouge–bleu–vert

**Demande :** tester le jeu avec le code secret rouge–rouge–bleu–vert.


Test réalisé le **20 novembre 2026** sur le moteur du jeu, avec un générateur déterministe imposant le secret **rouge–rouge–bleu–vert**. Le fichier testé était identique à la version GitHub d’`index.html` (blob `01484bc4b264f3790bfe4a8f3adfaac98798cb4a`).

Chaque ligne de proposition ci-dessous correspond à une partie indépendante utilisant ce même secret.

| Proposition ou comportement vérifié | Résultat attendu | Résultat observé | Statut |
| --- | --- | --- | --- |
| rouge–rouge–rouge–rouge | 2 bien placées, 0 mal placée | 2 bien placées, 0 mal placée | Réussi |
| bleu–vert–rouge–rouge | 0 bien placée, 4 mal placées | 0 bien placée, 4 mal placées | Réussi |
| rouge–bleu–rouge–vert | 2 bien placées, 2 mal placées | 2 bien placées, 2 mal placées | Réussi |
| rouge–rouge–bleu–bleu | 3 bien placées, 0 mal placée | 3 bien placées, 0 mal placée | Réussi |
| jaune–orange–violet–jaune | 0 bien placée, 0 mal placée | 0 bien placée, 0 mal placée | Réussi |
| rouge–rouge–bleu–vert | 4 bien placées et victoire | 4 bien placées et victoire | Réussi |
| Neuf erreurs puis le code exact au dixième essai | Victoire au dixième essai | Victoire ; historique de dix essais | Réussi |
| Nouvelle proposition après cette victoire | Refus sans ajout à l’historique | Refus ; historique toujours de dix essais | Réussi |

**Portée :** tests automatisés du moteur, exécutés avec `node test-secret.cjs` en local. Il ne s’agit pas d’une partie jouée dans le navigateur. Le code secret du site GitHub Pages n’a pas été modifié.

## 2 décembre 2026 — API commune 0.2 et moteur partagé

**Demande :** lire le contrat fourni, examiner le projet, implémenter l’API sur la même partie que l’interface et exécuter les vérifications disponibles.

**Version testée :** copie locale dérivée du commit 61bf7af4f6991cfa0502786d11106d6615846e92 ; le code modifié n’a pas encore de commit GitHub. L’identifiant SHA-256 ci-dessous désigne exactement le fichier exécuté, sans l’assimiler à un commit.

SHA-256 de jalon-1.html : 8073e5403ffbf14ff9fa628463af6d463e17dfcabbcc2d31112b28556a2427f4

### Résultats attendus définis avant exécution

| Famille | Attendu | Observé | Statut |
| --- | --- | --- | --- |
| T01 à T09 | Indices respectifs 1/2, 0/2, 0/4, 2/2, 4/0, 2/0, 2/2, 4/0, 1/2 ; un seul essai et une entrée, victoire seulement T05/T08. | Tous les indices, compteurs, historiques et statuts concordent, dans le moteur et dans le navigateur. | Réussi |
| Configuration et chargement | Version 0.2, palette et règles exactes, état not-started ; API absente sans test=1. | Valeurs attendues et exposition conditionnelle vérifiées. | Réussi |
| Refus des propositions | game-not-started ou game-finished prioritaires, puis type, longueur et couleur ; compteur et données inchangés. | Codes attendus sur les cas null, objets, chaînes, trous, éléments non chaînes, longueurs incorrectes et couleurs non exactes. | Réussi |
| Démarrage invalide | Error rejetée avec code et message ; état complet et écran conservés, lastError compris. | Toutes les formes incorrectes testées sont refusées sans mutation ; DOM comparé dans le navigateur. | Réussi |
| Copies indépendantes | Modifier arguments, configuration ou snapshots ne modifie pas la partie. | Aucune mutation interne observée. | Réussi |
| Victoire au dixième et refus à neuf essais | Proposition trop courte refusée au neuvième sans essai ; code exact suivant gagne à dix. | Victoire à dix puis game-finished sans ajout. | Réussi |
| Défaite et redémarrage | Dix erreurs donnent lost ; propositions bloquées ; redémarrage vide toutes les données et erreurs. | Attendus obtenus dans le moteur et à l’écran. | Réussi |
| Même partie API/interface | Un secret imposé par API s’applique au clic utilisateur ; Nouvelle partie dans l’interface se lit via getState. | Clic des quatre rouges : 2/0 et un essai ; remise à zéro ensuite ; API continue sur cette nouvelle partie. | Réussi |
| Redirection et rechargement | index.html conserve les paramètres et l’ancre ; rechargement test=1 revient à not-started. | Paramètres et ancre conservés, nouvel état propre. | Réussi |
| Régression des indices | Même résultat qu’un oracle indépendant par occurrences sur 6 561 paires. | Toutes les comparaisons passent. | Réussi |
| Secret rouge–rouge–bleu–vert | Six propositions de référence, puis victoire au dixième et blocage. | Sept scénarios passent. | Réussi |

### Exécutions et preuves

- Automatisé Node.js : node test-api.cjs ; 50/50 contrôles réussis. Preuves : api-node-results.json et preuves-api-node.txt.
- Automatisé navigateur : tests-api.html sur http://127.0.0.1:8765/ ; 56/56 contrôles réussis, API réelle et interface dans une iframe du même site. Preuve : api-browser-results.json.
- Régressions : node check-rules.cjs et node test-secret.cjs ; réussies, preuve dans preuves-regression.txt.
- Le script des tests ciblés a été adapté au nouvel état et ne réécrit plus automatiquement une entrée datée du 20 novembre lors d’une exécution future.
- Les suites Node et navigateur partagent des cas ; leurs totaux ne s’additionnent pas comme des scénarios distincts.

### Détail des contrôles moteur

| Comportement vérifié | Attendu | Observé | Statut |
| --- | --- | --- | --- |
| Chargement : version 0.2 et état not-started | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| Configuration commune exacte et copies indépendantes | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| Priorité game-not-started et lecture sans effets | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame sans options | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame undefined | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame objet vide | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| T01 : indices, compteur et historique | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| T02 : indices, compteur et historique | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| T03 : indices, compteur et historique | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| T04 : indices, compteur et historique | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| T05 : indices, compteur et historique | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| T06 : indices, compteur et historique | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| T07 : indices, compteur et historique | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| T08 : indices, compteur et historique | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| T09 : indices, compteur et historique | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess null → invalid-type | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess objet → invalid-type | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess chaîne → invalid-type | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess élément null prioritaire → invalid-type | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess élément numérique → invalid-type | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess tableau creux → invalid-type | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess cinq éléments dont undefined → invalid-type | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess vide → invalid-length | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess une couleur → invalid-length | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess trois couleurs → invalid-length | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess cinq chaînes → invalid-length | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess Violet → invalid-color | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess violet avec espace → invalid-color | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess purple → invalid-color | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| submitGuess position vide → invalid-color | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame null rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame tableau rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame chaîne rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame nombre rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame fonction rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame date rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame clé inconnue prioritaire rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame secret undefined rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame secret null rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame secret non tableau rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame secret creux rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame secret élément invalide rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame secret trois couleurs rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| startGame secret couleur invalide rejette sans changement | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| Secret, propositions et résultats indépendants des objets fournis ou retournés | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| Une proposition valide et un redémarrage effacent lastError | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| Violet est autorisé et quatre couleurs identiques sont valides | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| Victoire au dixième avec refus à neuf essais | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| Défaite à dix, blocage et redémarrage | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |
| Getters sans modification de l’état ou de l’écran | Assertions du scénario définies dans api-contract-checks.js ; voir détail ci-dessous. | Toutes les assertions de ce scénario passent. | réussi |

### Contrôles restant après la vérification publiée

| Contrôle | Attendu | Statut et motif |
| --- | --- | --- |
| Contexte neuf et caches sur la version publiée | Absence d’ancienne version et état initial propre. | À vérifier après publication. |
| Outil officiel et deux architectures | Conformité confirmée par l’outil enseignant sur les environnements prévus. | Non réalisé : outil et deux environnements non disponibles. |
| Autres navigateurs et accessibilité complète | Comportement cohérent et accessible. | Résultat non retrouvé pour cette nouvelle version. |


### Vérification sur GitHub Pages — 2 décembre 2026

- **Code publié et testé :** [commit b7228f0](https://github.com/Raphromage/Mastermind/commit/b7228f0ce432f55cec365e260f03de1979494827).
- **Jeu :** [jalon-1.html?test=1](https://raphromage.github.io/Mastermind/jalon-1.html?test=1).
- **Page de contrôle :** [tests-api.html](https://raphromage.github.io/Mastermind/api/tests-api.html).
- **Résultat effectivement obtenu :** **56/56 contrôles navigateur réussis, zéro échec**, le 2 décembre 2026 à 10:41:12 Europe/Zurich (09:41:12 UTC).
- **Accord API/interface :** vérifié après les opérations de mutation, y compris l’action utilisateur dans les sélecteurs et le bouton « Nouvelle partie ».
- **Intégrité :** le fichier servi par GitHub Pages a la même empreinte SHA-256 que celui testé localement : `8073e5403ffbf14ff9fa628463af6d463e17dfcabbcc2d31112b28556a2427f4`.
- **Preuve :** [api-published-results.json](api/api-published-results.json), qui conserve chaque contrôle et son statut.
- Les 56 contrôles en ligne reprennent la suite locale ; ils ne constituent pas 56 nouveaux scénarios distincts. L’outil officiel enseignant et deux architectures ne sont pas disponibles.
- Le tag historique `jalon-1` conserve le commit `b9c847973197d4c10ad5d805760d2b6a2639661f` ; il ne désigne pas cette nouvelle API.


## 2 décembre 2026 — PWA installable et QR code

**Demande :** rendre l’application installable sur smartphone et ordinateur avec un nom et une icône personnalisée, et fournir un QR vers l’adresse publique avec un guide d’installation.

**Version locale testée :** SHA-256 du jeu `a8547ac634cb83c8f89f63095a3fcf0ddb2bda7cd42acc3410281fb8129222be`. L’évolution porte sur l’en-tête PWA, le guide et les nouveaux actifs, sans modification du calcul des indices. Publication et contrôles publics suivis séparément.

| Comportement vérifié | Type | Attendu | Observé | Statut |
| --- | --- | --- | --- | --- |
| Manifeste : identité, affichage autonome et chemins du dépôt | Automatisé Node.js | Assertions de test-pwa.cjs ; chemin et cache limités à l’application. | Toutes les assertions de ce cas passent. | Réussi |
| Icônes PNG 192, 512 et maskable présentes aux bonnes dimensions | Automatisé Node.js | Assertions de test-pwa.cjs ; chemin et cache limités à l’application. | Toutes les assertions de ce cas passent. | Réussi |
| QR généré et décodé par deux bibliothèques distinctes | Automatisé Node.js | Assertions de test-pwa.cjs ; chemin et cache limités à l’application. | Toutes les assertions de ce cas passent. | Réussi |
| Jeu : manifeste, icône Apple, guide et script PWA | Automatisé Node.js | Assertions de test-pwa.cjs ; chemin et cache limités à l’application. | Toutes les assertions de ce cas passent. | Réussi |
| Service worker : précache complet avant activation | Automatisé Node.js | Assertions de test-pwa.cjs ; chemin et cache limités à l’application. | Toutes les assertions de ce cas passent. | Réussi |
| Activation : nettoyage limité aux anciennes versions de cette application | Automatisé Node.js | Assertions de test-pwa.cjs ; chemin et cache limités à l’application. | Toutes les assertions de ce cas passent. | Réussi |
| Jeu et icônes disponibles depuis le cache après coupure réseau | Automatisé Node.js | Assertions de test-pwa.cjs ; chemin et cache limités à l’application. | Toutes les assertions de ce cas passent. | Réussi |
| API test=1 : échec réseau sans repli vers une ancienne page cachée | Automatisé Node.js | Assertions de test-pwa.cjs ; chemin et cache limités à l’application. | Toutes les assertions de ce cas passent. | Réussi |
| Ressources des tests : aucun cache hors ligne | Automatisé Node.js | Assertions de test-pwa.cjs ; chemin et cache limités à l’application. | Toutes les assertions de ce cas passent. | Réussi |
| Réseau revenu : version actuelle reçue et requêtes hors périmètre ignorées | Automatisé Node.js | Assertions de test-pwa.cjs ; chemin et cache limités à l’application. | Toutes les assertions de ce cas passent. | Réussi |
| Manifeste, icônes et guide dans le navigateur | Automatisé navigateur | Manifest et images valides, guide ouvert depuis installer=1, worker actif et précache disponible. | 6/6 contrôles réussis. | Réussi |
| API avec service worker actif | Automatisé navigateur | Même contrat 0.2 et même partie ; aucune ancienne page servie aux tests. | 56/56 contrôles réussis. | Réussi |
| API du moteur après ajout PWA | Automatisé Node.js | Contrat inchangé. | 50/50 contrôles réussis. | Réussi |
| Non-régression des règles et du secret imposé | Automatisé Node.js | Indices conformes et cycle de vie correct. | 6 561 comparaisons et sept scénarios réussis. | Réussi |
| Page rechargée avec serveur local arrêté | Manuel navigateur | Jeu accessible depuis le cache et proposition utilisable. | Page rechargée, quatre rouges validés, compteur 1/10 et historique d’une entrée. | Réussi |
| Guide et QR sur largeur mobile | Manuel et mesure du DOM | Pas de débordement horizontal ; QR et instructions lisibles. | Largeur effective 375 px ; contenu 375 px, guide ouvert et QR visible. | Réussi |
| Décodage indépendant du QR | Automatisé Python | URL publique exacte avec installer=1. | Génération qrcode, lecture zxing-cpp : https://raphromage.github.io/Mastermind/?installer=1. | Réussi |

Commandes : `node test-pwa.cjs`, `node test-api.cjs`, `node check-rules.cjs`, `node test-secret.cjs`. Sorties dans `preuves-pwa-local.txt` ; résultats navigateur dans les fichiers pwa-*.json ; contrôle QR dans qr-verification.json.

### Prévu sans preuve d’exécution sur appareil réel

| Contrôle | Attendu | Statut |
| --- | --- | --- |
| Installation complète Android / Chrome ou Edge | Application ajoutée au lanceur avec nom et icône, fenêtre autonome. | Non réalisé sur téléphone physique. |
| Ajout à l’écran d’accueil iPhone / iPad | Nom et icône corrects, ouverture comme app web. | Non réalisé sur appareil iOS physique. |
| Installation complète Windows / macOS | Application ajoutée, nom et icône corrects. | Non réalisé au niveau du système ; aucune installation forcée pendant les tests. |
| Scan avec appareil photo d’un téléphone | Ouverture du site public et du guide d’installation. | Décodage logiciel vérifié ; scan caméra non réalisé. |

Les compteurs des suites API se recouvrent et ne s’additionnent pas en scénarios distincts.


### Publication et contrôle sur GitHub Pages

- **Version publiée :** [4f21ae3](https://github.com/Raphromage/Mastermind/commit/4f21ae34fa9aabea2943a918972da4dd7242228c).
- **Résultats du 2 décembre 2026 :** 6/6 contrôles PWA publics et 56/56 contrôles API publics réussis, avec service worker actif.
- **Parcours du QR :** l’adresse publique avec installer=1 redirige vers le jeu, ouvre le guide et affiche le statut hors connexion prêt.
- **Preuves publiques :** [pwa-published-results.json](pwa/pwa-published-results.json) et [pwa-api-published.json](pwa/pwa-api-published.json).
- **Installation sur appareils réels :** non exécutée pendant ce contrôle. Vérifier la confirmation système, le nom, l’icône et le lancement autonome sur les appareils cibles.


## Réorganisation API/PWA — 2 décembre 2026

Demande : regrouper les fichiers API et PWA dans deux répertoires distincts. Version locale : SHA-256 de jalon-1.html b6ae469c5b299170b20d0dfe88535a874c9e5547c300f1611f339053d0ad9b2e. Environnement : Node.js et navigateur Chromium, serveur local 127.0.0.1:8765. Les preuves antérieures sont conservées ; leurs anciens noms et commandes décrivent l’organisation de l’époque.

| Vérification | Type | Résultat attendu | Résultat observé | Statut |
|---|---|---|---|---|
| API moteur depuis api/test-api.cjs | Automatisé Node.js | Tous les contrôles restent conformes | 50/50 | Réussi |
| Calcul des indices et règles depuis api/check-rules.cjs | Automatisé Node.js | Exemples, refus, fin et redémarrage conformes ; indices identiques au calcul indépendant | Contrôles conformes et 6 561 comparaisons réussies | Réussi |
| Secret rouge–rouge–bleu–vert depuis api/test-secret.cjs | Automatisé Node.js | Indices attendus, victoire au dixième et blocage final | 7/7 scénarios | Réussi |
| Manifeste, chemins, icônes, cache et réseau simulé depuis pwa/test-pwa.cjs | Automatisé Node.js | Tous les chemins déplacés restent utilisables | 10/10 | Réussi |
| API et interface depuis api/tests-api.html | Automatisé navigateur | Chargement du jeu et accord API/interface préservés | 56/56, zéro échec | Réussi |
| Ressources et cache depuis pwa/tests-pwa.html | Automatisé navigateur | Manifeste, images, guide, jeu et précache accessibles | 6/6, zéro échec | Réussi |

Preuves : [API Node](api/reorganisation-node.json), [PWA Node](pwa/reorganisation-node.json), [API navigateur](api/reorganisation-navigateur.json), [PWA navigateur](pwa/reorganisation-navigateur.json) et [sortie des commandes](api/reorganisation-commandes.txt).

Limites des contrôles locaux : pas de nouvelle installation sur appareil réel ni de coupure réelle du réseau pour cette réorganisation ; le repli hors connexion a été vérifié en réseau simulé et le précache réel dans le navigateur. La publication a ensuite été contrôlée ci-dessous.

### Contrôle après publication — 2 décembre 2026

Publication autorisée par l’utilisateur. Version du jeu testée : commit [53ad063](https://github.com/Raphromage/Mastermind/commit/53ad063863c3e62e5a678698086a6f459703d2f6). Déploiement GitHub Pages réussi, exécution 46860546916. Environnement : navigateur Chromium sur le site public en HTTPS.

| Vérification | Type | Résultat attendu | Résultat observé | Statut |
|---|---|---|---|---|
| Nouvelle adresse api/tests-api.html | Automatisé navigateur | API 0.2 et interface conformes après déplacement | 56/56 contrôles, zéro échec, à 11:23:55 Europe/Zurich | Réussi |
| Nouvelle adresse pwa/tests-pwa.html | Automatisé navigateur | Manifeste, icônes, QR, guide et précache accessibles | 6/6 contrôles, zéro échec, à 11:23:58 Europe/Zurich | Réussi |
| Adresse publique /Mastermind/?installer=1 | Contrôle visuel navigateur | Redirection vers le jeu et ouverture du guide avec QR lisible | Redirection conservée ; guide ouvert ; image présente ; statut prêt hors connexion affiché | Réussi |
| Tag historique jalon-1 | Lecture GitHub | Conserver son commit | b9c847973197d4c10ad5d805760d2b6a2639661f inchangé | Réussi |

Preuves : [API publique](api/reorganisation-publication.json), [PWA publique](pwa/reorganisation-publication.json). Les suites publiques reprennent les scénarios locaux. L’installation dans le système sur appareils réels et une nouvelle coupure réelle du réseau ne sont pas réalisées dans ce contrôle.

## Message des positions vides — 2 décembre 2026

Demande : préciser qu’il faut remplir les quatre positions lorsqu’une proposition vide est refusée. Version locale du jeu : SHA-256 `a8f95bf8d75025591eb7f538e113bcbd8a3429487a75fb9e8116ba24a8771153`. Environnement : navigateur Chromium sur localhost et Node.js. Le code d’erreur API reste `invalid-color` ; seul le message des positions vides est précisé. Cache PWA incrémenté à v4.

| Comportement vérifié | Type | Résultat attendu | Résultat observé | Statut |
|---|---|---|---|---|
| Valider les quatre positions vides | Manuel via commandes du navigateur | Message demandant les quatre couleurs ; aucun essai consommé, historique vide | « Choisissez une couleur dans chacune des quatre positions avant de valider. » ; compteur 0/10, historique vide | Réussi |
| Choisir rouge en position 1, puis valider | Manuel via commandes du navigateur | Même explication et aucun essai consommé | Message identique ; compteur 0/10, historique vide | Réussi |
| Compléter les quatre positions avec rouge et valider | Manuel via commandes du navigateur | Proposition acceptée, un essai et une entrée historique | Compteur 1/10, une entrée et indices affichés | Réussi |
| Cliquer sur Nouvelle partie | Manuel via commandes du navigateur | Compteur, historique et sélection remis à zéro | Compteur 0/10, historique vide, quatre positions vides | Réussi |
| Suite API moteur : node api/test-api.cjs | Automatisé Node.js | Contrat et refus préservés | 50/50 contrôles réussis | Réussi |
| Règles : node api/check-rules.cjs | Automatisé Node.js | Règles et calcul des indices préservés | Contrôles réussis et 6 561 comparaisons conformes | Réussi |
| Suite PWA : node pwa/test-pwa.cjs | Automatisé Node.js | Ressources et cache conformes | 10/10 contrôles réussis | Réussi |

Limites des contrôles locaux : aucune nouvelle installation sur appareil réel ni nouvelle suite API complète dans le navigateur pour cette correction. La publication a ensuite été vérifiée ci-dessous.


### Publication du message corrigé — 2 décembre 2026

Correction publiée avec autorisation : [commit aebe4d8](https://github.com/Raphromage/Mastermind/commit/aebe4d88fd4307f25cd604be69d539e81f33030c). Déploiement GitHub Pages réussi (exécution 46863500697). Contrôle manuel dans le navigateur sur le site public HTTPS : validation avec quatre positions vides, puis avec seulement rouge en position 1. Attendu et observé pour les deux cas : « Choisissez une couleur dans chacune des quatre positions avant de valider. », compteur 0/10, historique vide. **Statut : réussi pour les deux cas.** Les contrôles locaux précédents restent valables ; aucune nouvelle installation sur appareil physique n’a été exécutée.

## Dix lignes de propositions permanentes — 9 décembre 2026

Demande : afficher les dix lignes possibles dès le début, puis remplir une ligne par proposition valide. Version locale du jeu : SHA-256 3f777aebfca302ce9363b4b663ff25f3515c84a09c01437393f8721231073804. Environnement : Node.js sous Windows. Le moteur du jeu reste identique ; le cache PWA passe à v5.

| Comportement vérifié | Type | Résultat attendu | Résultat observé | Statut |
|---|---|---|---|---|
| Chargement et démarrage | Automatisé, DOM simulé, api/test-history.cjs | Dix lignes numérotées, chacune avec quatre emplacements vides | Dix lignes et quarante emplacements vides | Réussi |
| Proposition vide | Automatisé, DOM simulé | Aucune ligne remplie | Dix lignes non utilisées | Réussi |
| Dix propositions valides sans victoire | Automatisé, DOM simulé | Une ligne remplie à chaque essai, avec couleurs et indices | Remplissage progressif de 1 à 10, défaite au dixième essai | Réussi |
| Victoire anticipée et blocage après la fin | Automatisé, DOM simulé | Garder les dix lignes ; ne pas remplir davantage après la fin | Une ligne remplie et neuf non utilisées après victoire ; blocage après victoire et défaite | Réussi |
| Nouvelle partie | Automatisé, DOM simulé | Vider les dix lignes | Dix lignes non utilisées et historique remis à zéro | Réussi |
| API moteur, node api/test-api.cjs | Automatisé Node.js | Contrat API préservé | 50/50 contrôles réussis | Réussi |
| PWA, node pwa/test-pwa.cjs | Automatisé Node.js | Manifeste, actifs et cache conformes | 10/10 contrôles réussis | Réussi |
| Affichage réel, clavier et petit écran ; suite api/tests-api.html adaptée | Navigateur | Dix lignes lisibles et suite conforme | Non exécuté : le navigateur automatisé ne démarre pas (erreur Windows 1920) | Non réalisé |

Le contrôle de rendu emploie le vrai moteur et la vraie fonction de rendu avec un DOM simulé ; il ne vérifie pas la mise en page dans un navigateur. La publication autorisée a ensuite été vérifiée ci-dessous.


### Publication des dix lignes — 9 décembre 2026

Publication autorisée : [commit a0986a1](https://github.com/Raphromage/Mastermind/commit/a0986a1040d399a937a10900c6beebd6dc8c1091). Déploiement GitHub Pages réussi (exécution 48269944773). Contrôles du 9 décembre à 10:22 Europe/Zurich.

| Vérification | Type | Résultat attendu | Résultat observé | Statut |
|---|---|---|---|---|
| Jeu, worker v5 et deux fichiers de contrôle publiés | Requêtes HTTP publiques et comparaison | Réponses 200 et contenus identiques à la version locale testée | Quatre réponses 200, quatre contenus identiques | Réussi |
| Dix lignes et remplissage sur le fichier servi par Pages | Automatisé Node.js, DOM simulé | Dix lignes au chargement, refus sans ajout, progression de 1 à 10, blocage après la fin, remise à zéro | Tous les cas conformes sur le fichier public téléchargé | Réussi |
| Apparence sur ordinateur et petit écran, interaction réelle au clavier | Navigateur | Lignes lisibles et commandes utilisables | Non réalisé : outil navigateur indisponible, erreur Windows 1920 | Non réalisé |

Preuve : [api/dix-lignes-publication.json](api/dix-lignes-publication.json). Le contrôle simulé ne remplace pas une vérification visuelle. Le tag historique reste inchangé.

## Choisir les couleurs par clic — 9 décembre 2026

Demande : remplacer les listes déroulantes par un choix direct des couleurs. Version locale : SHA-256 579b28f5c40b293d86a8e3caa4a4a96626731f56319d6de817edb0e5f04fca96. Environnement : Node.js sous Windows. Le moteur et le contrat API restent identiques ; le cache PWA passe à v6.

| Comportement vérifié | Type | Résultat attendu | Résultat observé | Statut |
|---|---|---|---|---|
| Commandes initiales et démarrage | Automatisé, DOM simulé : api/test-palette.cjs | Quatre positions, six couleurs dans l’ordre commun, boutons bloqués avant démarrage puis activés | Commandes, libellés, position active et activation conformes | Réussi |
| Clics successifs et répétitions | Automatisé, DOM simulé | Remplir les quatre positions sans valider automatiquement | Rouge, rouge, bleu, vert saisis ; aucun essai consommé avant validation | Réussi |
| Modification ciblée | Automatisé, DOM simulé | Un clic sur une position puis une couleur ne modifie que cette position | Deuxième position changée puis restaurée, les trois autres conservées | Réussi |
| Saisie vide et partielle | Automatisé, DOM simulé | Refus sans essai ni ligne remplie ; choix existant conservé | Refus conformes, puis proposition partielle complétée et acceptée | Réussi |
| Validation, fin et nouvelle partie | Automatisé, DOM simulé | Même partie que l’API, dix lignes conservées, blocage à la fin, remise à zéro | Victoire, défaite au dixième, blocage et redémarrage conformes | Réussi |
| Suite complète des nouveaux boutons | Automatisé, DOM simulé | Tous les scénarios de api/test-palette.cjs conformes | 10/10 scénarios réussis | Réussi |
| Historique et API moteur | Automatisé Node.js | Dix lignes et contrat API préservés | api/test-history.cjs réussi et api/test-api.cjs 50/50 | Réussi |
| PWA | Automatisé Node.js | Ressources et cache conformes | pwa/test-pwa.cjs 10/10 | Réussi |
| Affichage réel, petit écran, Tab/Entrée/Espace et suite navigateur adaptée | Navigateur | Boutons lisibles et utilisables ; API/interface conformes | Non exécuté : outil navigateur indisponible, erreur de démarrage Windows 1920 | Non réalisé |

Preuve : [api/palette-local-results.json](api/palette-local-results.json). Le contrôle simulé exécute le vrai moteur et le vrai script d’interface avec des événements DOM simulés. Il ne valide ni la mise en page ni le comportement natif du clavier. Les cinq premières lignes du tableau détaillent les dix scénarios de la suite ; elles ne représentent pas des tests supplémentaires. La publication a ensuite été vérifiée ci-dessous.


### Publication de la palette — 9 décembre 2026

Publication autorisée : [commit a9fecde](https://github.com/Raphromage/Mastermind/commit/a9fecde3483af62808c7abc2a00fbcb2abb21f5f). Déploiement GitHub Pages réussi (exécution 48271913796). Vérification à 10:34 Europe/Zurich.

| Vérification | Type | Résultat attendu | Résultat observé | Statut |
|---|---|---|---|---|
| Jeu, worker v6 et trois fichiers de contrôle | HTTP public et comparaison | Réponses 200, contenus identiques à la version locale testée | Cinq réponses 200 et contenus identiques | Réussi |
| Palette sur la version servie par Pages | Automatisé Node.js, DOM simulé | Remplissage par clics, modification ciblée, refus, validation, blocage et remise à zéro conformes | 10/10 scénarios réussis | Réussi |
| Historique sur la version servie par Pages | Automatisé Node.js, DOM simulé | Dix lignes permanentes et remplissage conforme aux essais | Contrôles de chargement, progression, fin et redémarrage réussis | Réussi |
| Apparence et clavier réels sur ordinateur et petit écran | Navigateur | Boutons lisibles et utilisables | Non réalisé : outil navigateur indisponible (erreur Windows 1920) | Non réalisé |

Preuve : [api/palette-publication.json](api/palette-publication.json). Ces scénarios reprennent les contrôles locaux, exécutés cette fois sur les fichiers téléchargés depuis le site public. La simulation ne vérifie pas la mise en page ni l’activation native au clavier.

## Correction du contraste des couleurs — 16 décembre 2026

Demande : appliquer les corrections suggérées par Playwright, notamment le défaut de contraste et les couleurs. Les styles de couleur sont limités aux pions ; les noms restent sur un fond sombre. Le survol des boutons de saisie ne change plus leur luminosité. Cache PWA v7. Les règles, les six identifiants et les couleurs des pions restent identiques. Le rapport Word du 9 décembre reste une preuve historique de la version précédente.

Environnement : Microsoft Edge / Chromium 159.0.4402.55, Playwright 1.62.1, headless, serveur local http://127.0.0.1:8765/. Version SHA-256 : 81a81296d3d35b7a8ecfd9bca13db3fb92ed2db9533e2a939528c04355665f7d. Aucun contrôle du déploiement public ni nouvelle installation physique. Le premier scénario conserve son ancien nom Adresse publique, mais teste ici une redirection HTTP locale.

Bilan : 50 contrôles headless, 50 réussis et 0 échec. Les six libellés des positions remplies non actives présentent un contraste de 8,65:1, au-dessus du seuil de 4,5:1.

| # | Contrôle | Conditions | Méthode | Attendu | Observé | Statut |
|---|---|---|---|---|---|---|
| 1 | Adresse publique et redirection | Autre : navigation HTTPS ; écran (DOM) | Ouvrir l’URL racine, attendre les boutons de la palette, lire la réponse HTTP, le titre et l’adresse finale. | Redirection locale, HTTP 200 et titre Mastermind | http://127.0.0.1:8765/jalon-1.html | réussi |
| 2 | État initial | Écran (DOM) | Lire le compteur, les quatre positions et l’état du bouton Valider. | 0/10, quatre positions vides et bouton de validation actif. | Conforme | réussi |
| 3 | Dix lignes numérotées | Écran (DOM et capture) | Compter les lignes, lire les numéros et compter les emplacements vides ; prendre une capture complète. | Dix lignes de #1 à #10 et quarante emplacements vides. | Conforme | réussi |
| 4 | Palette et noms des couleurs | Écran (DOM) | Lire l’ordre des six boutons et compter les positions ainsi que les listes déroulantes. | Six boutons dans l’ordre rouge, bleu, vert, jaune, orange, violet, sans liste déroulante. | Conforme | réussi |
| 5 | Proposition entièrement vide à la souris | Souris ; écran (DOM) | Cliquer sur Valider ; lire le message, le compteur et les lignes remplies. | Refus explicite, compteur 0 et historique intact. | Conforme | réussi |
| 6 | Choisir Rouge à la souris | Souris ; écran (DOM) | Cliquer sur Nouvelle partie puis sur Choisir Rouge ; lire les quatre valeurs et la position active. | Le premier emplacement prend la bonne couleur et la position 2 devient active. | Conforme | réussi |
| 7 | Choisir Bleu à la souris | Souris ; écran (DOM) | Cliquer sur Nouvelle partie puis sur Choisir Bleu ; lire les quatre valeurs et la position active. | Le premier emplacement prend la bonne couleur et la position 2 devient active. | Conforme | réussi |
| 8 | Choisir Vert à la souris | Souris ; écran (DOM) | Cliquer sur Nouvelle partie puis sur Choisir Vert ; lire les quatre valeurs et la position active. | Le premier emplacement prend la bonne couleur et la position 2 devient active. | Conforme | réussi |
| 9 | Choisir Jaune à la souris | Souris ; écran (DOM) | Cliquer sur Nouvelle partie puis sur Choisir Jaune ; lire les quatre valeurs et la position active. | Le premier emplacement prend la bonne couleur et la position 2 devient active. | Conforme | réussi |
| 10 | Choisir Orange à la souris | Souris ; écran (DOM) | Cliquer sur Nouvelle partie puis sur Choisir Orange ; lire les quatre valeurs et la position active. | Le premier emplacement prend la bonne couleur et la position 2 devient active. | Conforme | réussi |
| 11 | Choisir Violet à la souris | Souris ; écran (DOM) | Cliquer sur Nouvelle partie puis sur Choisir Violet ; lire les quatre valeurs et la position active. | Le premier emplacement prend la bonne couleur et la position 2 devient active. | Conforme | réussi |
| 12 | Refuser une proposition de 1 couleur(s) | Souris ; écran (DOM) | Cliquer sur rouge, mémoriser la saisie puis cliquer sur Valider ; comparer saisie, compteur et historique. | Aucun essai ni ligne rempli ; sélection conservée. | Conforme | réussi |
| 13 | Refuser une proposition de 2 couleur(s) | Souris ; écran (DOM) | Cliquer sur rouge puis bleu, mémoriser la saisie puis cliquer sur Valider ; comparer saisie, compteur et historique. | Aucun essai ni ligne rempli ; sélection conservée. | Conforme | réussi |
| 14 | Refuser une proposition de 3 couleur(s) | Souris ; écran (DOM) | Cliquer sur rouge, bleu puis vert, mémoriser la saisie puis cliquer sur Valider ; comparer saisie, compteur et historique. | Aucun essai ni ligne rempli ; sélection conservée. | Conforme | réussi |
| 15 | Avance automatique et répétitions | Souris ; écran (DOM) | Cliquer quatre fois sur rouge, sans cliquer sur Valider ; lire les positions et le compteur. | Quatre clics sur rouge remplissent les quatre positions sans validation. | Conforme | réussi |
| 16 | Boucle après la quatrième position | Souris ; écran (DOM) | Cliquer sur violet puis comparer les quatre positions. | Le cinquième choix remplace la première position uniquement. | Conforme | réussi |
| 17 | Correction de chacune des quatre positions | Souris ; écran (DOM) | Pour chacune des quatre positions, cliquer sur cette position puis sur orange ; comparer les autres valeurs avant et après. | Cliquer sur une position puis une couleur ne change que cette position. | Conforme | réussi |
| 18 | Sélection sans modification | Souris (clic et survol) ; écran (DOM) | Mémoriser la saisie, sélectionner la position 2, survoler violet puis comparer la saisie et le compteur. | Cliquer sur une position et survoler une couleur ne consomme pas d’essai. | Conforme | réussi |
| 19 | Validation à la souris | Souris ; écran (DOM et capture) | Mémoriser les couleurs puis cliquer sur Valider ; lire la première ligne, les deux indices et le nombre de lignes. | Une proposition complète remplit une seule ligne avec quatre couleurs et deux indices. | Conforme | réussi |
| 20 | Historique conservé pendant la correction | Souris ; écran (DOM) | Mémoriser l’historique ; si la partie n’est pas terminée, modifier la position 1 en violet ; comparer l’historique. | Changer la saisie ne modifie pas une proposition déjà validée. | Conforme | réussi |
| 21 | Nouvelle partie depuis une partie entamée | Souris ; écran (DOM et focus) | Cliquer sur Nouvelle partie ; lire la saisie, la position active, le focus, le compteur et les lignes en attente. | Compteur, dix lignes et choix remis à zéro ; première position active et focalisée. | Conforme | réussi |
| 22 | Navigation Tab et Maj+Tab | Clavier : Tab et Maj+Tab ; écran (focus) | Appuyer sur Tab, Maj+Tab puis quatre fois sur Tab ; vérifier l’élément focalisé après chaque étape. | Les positions et couleurs sont atteignables dans un ordre cohérent. | Conforme | réussi |
| 23 | Focus visible au clavier | Clavier (état hérité) ; écran (style calculé) | Lire la largeur et le style de la bordure de focus du bouton focalisé. | La commande focalisée affiche une bordure de focus visible. | {"style":"solid","width":"3px"} | réussi |
| 24 | Saisie par Espace et Entrée | Clavier : Espace, Entrée et Tab ; écran (DOM) | Appuyer deux fois sur Espace, Tab, Entrée, Tab puis Espace ; lire la proposition et le compteur. | Le clavier remplit rouge, rouge, bleu, vert sans envoyer la proposition. | Conforme | réussi |
| 25 | Validation par Entrée | Clavier : Tab et Entrée ; écran (DOM) | Appuyer quatre fois sur Tab pour atteindre Valider puis sur Entrée ; lire le compteur et les dix lignes. | Atteindre Valider avec Tab puis Entrée ajoute un essai. | Conforme | réussi |
| 26 | Sélection de position par Entrée | Souris de préparation ; clavier : Tab et Entrée ; écran (DOM) | Cliquer sur Nouvelle partie, appuyer sur Tab puis Entrée et lire la position active et le compteur. | Entrée sur une position permet de la sélectionner sans soumettre la proposition. | Conforme | réussi |
| 27 | Refus au clavier | Clavier : Entrée ; autre : focus placé par Playwright ; écran (DOM) | Placer le focus sur Valider avec Playwright, appuyer sur Entrée puis lire le message et le compteur. | Entrée sur Valider refuse les quatre positions vides sans consommer d’essai. | Conforme | réussi |
| 28 | Règles accessibles à la souris | Souris ; écran (DOM) | Cliquer sur le titre de l’annexe ; vérifier son ouverture, les sept éléments de règles et le texte du second exemple. | L’annexe s’ouvre et contient les sept règles et deux exemples. | Conforme | réussi |
| 29 | Règles accessibles au clavier | Clavier : Entrée et Espace ; autre : focus placé par Playwright ; écran (DOM) | Focaliser son titre avec Playwright ; appuyer sur Entrée puis Espace et lire l’état ouvert/fermé. | Entrée ferme puis Espace ouvre l’annexe. | Conforme | réussi |
| 30 | Guide d’installation et QR | Souris ; écran (DOM, image et capture) | Cliquer sur le guide ; vérifier les titres Android, iPhone et iPad, Ordinateur, puis le chargement de l’image QR. | Le guide est ouvrable, contient les trois plateformes et un QR lisible. | Conforme | réussi |
| 31 | Téléchargement du QR | Souris ; autre : téléchargement de fichier | Cliquer sur le lien, attendre l’événement de téléchargement puis enregistrer le fichier et vérifier sa taille. | Le lien produit un fichier PNG non vide. | Conforme | réussi |
| 32 | Victoire par déduction | Souris ; écran (indices et révélation) ; autre : déduction indépendante | Composer et valider des propositions par clics ; filtrer les codes possibles d’après les seuls indices affichés ; après victoire, recalculer les indices du journal à partir du code normalement révélé. | Une partie est gagnée avant dix essais en utilisant seulement les indices visibles. | 5 essai(s), indices contrôlés après révélation normale. | réussi |
| 33 | Blocage après victoire | Souris (clic par coordonnées) ; écran (DOM) | Mémoriser saisie et historique ; cliquer au centre du bouton rouge désactivé avec le pointeur ; comparer les valeurs. | Un clic réel sur une couleur désactivée ne modifie ni la saisie ni l’historique. | Conforme | réussi |
| 34 | Nouvelle partie après victoire | Souris ; écran (DOM) | Cliquer sur Nouvelle partie ; vérifier les quatre points d’interrogation, les dix lignes et les dix commandes de saisie. | Le jeu redevient jouable avec dix lignes vides et code caché. | Conforme | réussi |
| 35 | Victoire au dixième essai | Souris ; écran (indices et révélation) ; autre : déduction indépendante | Déduire le code par les indices, utiliser des propositions différentes du code déduit jusqu’au neuvième essai puis soumettre le code au dixième ; comparer tous les indices après révélation. | Neuf propositions sans victoire puis code déduit au dixième donnent la victoire. | Victoire au dixième ; tous les indices concordent avec le code révélé. | réussi |
| 36 | Défaite après dix essais et code fixe | Souris ; écran (indices et révélation) ; autre : recalcul indépendant | Soumettre quatre rouges puis répéter cette proposition fausse jusqu’à dix essais ; lire le message, les commandes et le code révélé, puis recalculer les dix indices. | Répéter une proposition reconnue fausse conduit à la défaite au dixième essai. | Défaite à 10/10 ; dix indices identiques et conformes au secret révélé. | réussi |
| 37 | Blocage après défaite | Souris (clic par coordonnées) ; écran (DOM) | Mémoriser l’historique puis cliquer au centre du bouton violet désactivé ; comparer les lignes et le compteur. | Une couleur désactivée ne remplit pas une onzième ligne. | Conforme | réussi |
| 38 | Nouvelle partie après défaite | Souris ; écran (DOM) | Cliquer sur Nouvelle partie ; lire les quatre choix, les six boutons de couleur et les emplacements vides. | La partie et la saisie sont réinitialisées, toutes les couleurs redeviennent utilisables. | Conforme | réussi |
| 39 | Rechargement de la page | Souris ; autre : rechargement Playwright ; écran (DOM) | Recharger la page avec Playwright puis relire le compteur, la saisie et les dix lignes. | Une nouvelle ouverture démarre une partie neuve, conformément au guide. | Conforme | réussi |
| 40 | Redirection avec paramètres et ancre | Autre : navigation URL ; écran (DOM) | Ouvrir cette URL, attendre la palette et lire les paramètres et l’ancre de l’adresse finale. | L’adresse d’entrée conserve les paramètres et l’ancre. | Conforme | réussi |
| 41 | Erreurs JavaScript pendant les parcours en ligne | Autre : écoute des erreurs JavaScript | Recueillir les événements pageerror pendant la campagne et vérifier que la liste est vide à ce stade. | Aucune exception JavaScript non interceptée. | 0 erreur JavaScript non interceptée. | réussi |
| 42 | Affichage à 320 px | Écran émulé ; souris de préparation ; autre : mesures de mise en page | Fixer la largeur, réinitialiser la partie, comparer les largeurs du document et du corps à la fenêtre ; mesurer les dix boutons et compter les lignes ; capturer la page entière. | Aucun débordement horizontal, dix lignes et boutons suffisamment grands. | {"viewport":320,"document":320,"body":320} | réussi |
| 43 | Affichage à 375 px | Écran émulé ; souris de préparation ; autre : mesures de mise en page | Fixer la largeur, réinitialiser la partie, comparer les largeurs du document et du corps à la fenêtre ; mesurer les dix boutons et compter les lignes ; capturer la page entière. | Aucun débordement horizontal, dix lignes et boutons suffisamment grands. | {"viewport":375,"document":375,"body":375} | réussi |
| 44 | Affichage à 768 px | Écran émulé ; souris de préparation ; autre : mesures de mise en page | Fixer la largeur, réinitialiser la partie, comparer les largeurs du document et du corps à la fenêtre ; mesurer les dix boutons et compter les lignes ; capturer la page entière. | Aucun débordement horizontal, dix lignes et boutons suffisamment grands. | {"viewport":768,"document":768,"body":768} | réussi |
| 45 | Affichage à 1440 px | Écran émulé ; souris de préparation ; autre : mesures de mise en page | Fixer la largeur, réinitialiser la partie, comparer les largeurs du document et du corps à la fenêtre ; mesurer les dix boutons et compter les lignes ; capturer la page entière. | Aucun débordement horizontal, dix lignes et boutons suffisamment grands. | {"viewport":1440,"document":1440,"body":1440} | réussi |
| 46 | Parcours tactile émulé à 375 px | Autre : tactile émulé ; écran mobile émulé | Ouvrir le jeu ; toucher rouge, rouge, bleu, vert puis Valider avec la méthode tap de Playwright ; vérifier les choix, le compteur et les lignes. | Quatre touches sur les couleurs puis Valider remplissent une ligne. | Conforme | réussi |
| 47 | Préparation hors connexion visible | Écran (statut et guide) ; autre : navigation et préparation du cache | Ouvrir l’URL avec installer=1 ; attendre le texte Jeu prêt hors connexion et vérifier l’ouverture du guide. | Le guide indique que le jeu est prêt hors connexion. | Conforme | réussi |
| 48 | Rechargement et jeu hors connexion | Souris ; écran (DOM et capture) ; autre : coupure réseau Playwright | Couper le réseau avec setOffline(true), recharger réellement la page, choisir rouge, rouge, bleu, vert par clics puis valider ; rétablir le réseau en fin de contrôle. | Après préparation, le jeu se recharge sans réseau et accepte une proposition. | Conforme | réussi |
| 49 | Retour en ligne | Souris ; écran (DOM) ; autre : rétablissement réseau | Recharger le jeu, cliquer sur Nouvelle partie puis lire le compteur et les boutons de couleur activés. | Le jeu se recharge et reste utilisable après rétablissement du réseau. | Conforme | réussi |
| 50 | Contraste du nom des couleurs dans les positions remplies non actives | Souris de préparation ; écran et styles calculés ; calcul de contraste | Nouvelle partie pour chaque couleur ; remplir la première position, laisser la sélection avancer, mesurer les couleurs du libellé et du fond opaque ; comparer au seuil de 4,5:1. | Au moins 4,5:1 pour les petits libellés des commandes actives (WCAG 2.2, 1.4.3). | Rouge 8.65:1, Bleu 8.65:1, Vert 8.65:1, Jaune 8.65:1, Orange 8.65:1, Violet 8.65:1 | réussi |

Preuve : [api/correction-contraste-2026-12-16.json](api/correction-contraste-2026-12-16.json). Captures et trace dans output/mastermind-correction-contraste-2026-12-16/ au niveau Atelier-techno. Capture de contraste examinée visuellement. Les événements clavier et souris sont réels dans le navigateur headless ; le tactile et les largeurs d’écran sont émulés. Les limites de navigateur unique, d’absence de lecteur d’écran et d’audit exhaustif restent applicables. Correction locale, non publiée.


## Compteur de tentatives plus visible — 16 décembre 2026

Demande : afficher le compteur clairement entre le texte d’aide et les quatre positions. Version locale SHA-256 0a5b2ccca1b3adfe87ab4f80b91f165960459490d3d105472df12ee264e50560. Playwright headless, Edge 159.0.4402.55, URL locale http://127.0.0.1:8765/jalon-1.html.

| Contrôle | Conditions | Méthode | Attendu | Observé | Statut |
|---|---|---|---|---|---|
| Compteur placé entre aide et proposition à 1440 px | Écran headless et fenêtre émulée | Fixer la largeur ; comparer les rectangles aide, compteur et positions ; vérifier le débordement et capturer la page. | Un compteur unique, visible, après le texte et avant les quatre positions, sans débordement. | Emplacement conforme, sans débordement ; annonces accessibles activées. | réussi |
| Compteur placé entre aide et proposition à 375 px | Écran headless et fenêtre émulée | Fixer la largeur ; comparer les rectangles aide, compteur et positions ; vérifier le débordement et capturer la page. | Un compteur unique, visible, après le texte et avant les quatre positions, sans débordement. | Emplacement conforme, sans débordement ; annonces accessibles activées. | réussi |
| Compteur placé entre aide et proposition à 320 px | Écran headless et fenêtre émulée | Fixer la largeur ; comparer les rectangles aide, compteur et positions ; vérifier le débordement et capturer la page. | Un compteur unique, visible, après le texte et avant les quatre positions, sans débordement. | Emplacement conforme, sans débordement ; annonces accessibles activées. | réussi |
| Compteur initial | Écran (DOM) | Lire les deux nombres en début de partie. | 0 essai utilisé et 10 tentatives restantes. | Conforme | réussi |
| Refus sans consommation | Souris et écran | Cliquer sur Valider avec quatre positions vides. | Toujours 0 utilisé et 10 restantes. | Conforme | réussi |
| Validation au clavier | Souris, clavier et écran | Choisir quatre rouges puis focaliser Valider et appuyer sur Entrée. | 1 essai utilisé et 9 tentatives restantes. | Conforme | réussi |
| Limite et blocage à dix essais | Souris et écran | Démarrer puis répéter une proposition rouge reconnue fausse jusqu’à dix essais ; cliquer le bouton désactivé par coordonnées. | 10 essais utilisés, 0 restante ; compteur bloqué après la fin. | Conforme | réussi |
| Nouvelle partie | Souris et écran | Cliquer sur Nouvelle partie après la défaite. | Retour à 0 utilisé, 10 restantes et dix lignes vides. | Conforme | réussi |

Bilan : 8/8 contrôles réussis. Capture à 375 px examinée visuellement. Preuve : [compteur-headless-2026-12-16.json](api/compteur-headless-2026-12-16.json). Les anciennes campagnes restent conservées. Correction locale non publiée ; pas de test sur appareil physique.


### Publication du compteur et des couleurs — 16 décembre 2026

Publication autorisée et déploiement GitHub Pages réussi : commit 85ffd624fff553eb9df11d7e6696cdbd8e060ded, exécution 49769513320. Vérification sur le site public en headless avec Edge 159.0.4402.55. Le fichier servi correspond à la version locale corrigée (SHA-256 0a5b2ccca1b3adfe87ab4f80b91f165960459490d3d105472df12ee264e50560). Les mentions locales précédentes décrivent les contrôles avant cette publication.

| Contrôle | Conditions | Méthode | Attendu | Observé | Statut |
|---|---|---|---|---|---|
| Compteur placé entre aide et proposition à 1440 px | Écran headless et fenêtre émulée | Fixer la largeur ; comparer les rectangles aide, compteur et positions ; vérifier le débordement et capturer la page. | Un compteur unique, visible, après le texte et avant les quatre positions, sans débordement. | Emplacement conforme, sans débordement ; annonces accessibles activées. | réussi |
| Compteur placé entre aide et proposition à 375 px | Écran headless et fenêtre émulée | Fixer la largeur ; comparer les rectangles aide, compteur et positions ; vérifier le débordement et capturer la page. | Un compteur unique, visible, après le texte et avant les quatre positions, sans débordement. | Emplacement conforme, sans débordement ; annonces accessibles activées. | réussi |
| Compteur placé entre aide et proposition à 320 px | Écran headless et fenêtre émulée | Fixer la largeur ; comparer les rectangles aide, compteur et positions ; vérifier le débordement et capturer la page. | Un compteur unique, visible, après le texte et avant les quatre positions, sans débordement. | Emplacement conforme, sans débordement ; annonces accessibles activées. | réussi |
| Compteur initial | Écran (DOM) | Lire les deux nombres en début de partie. | 0 essai utilisé et 10 tentatives restantes. | Conforme | réussi |
| Refus sans consommation | Souris et écran | Cliquer sur Valider avec quatre positions vides. | Toujours 0 utilisé et 10 restantes. | Conforme | réussi |
| Validation au clavier | Souris, clavier et écran | Choisir quatre rouges puis focaliser Valider et appuyer sur Entrée. | 1 essai utilisé et 9 tentatives restantes. | Conforme | réussi |
| Limite et blocage à dix essais | Souris et écran | Démarrer puis répéter une proposition rouge reconnue fausse jusqu’à dix essais ; cliquer le bouton désactivé par coordonnées. | 10 essais utilisés, 0 restante ; compteur bloqué après la fin. | Conforme | réussi |
| Nouvelle partie | Souris et écran | Cliquer sur Nouvelle partie après la défaite. | Retour à 0 utilisé, 10 restantes et dix lignes vides. | Conforme | réussi |
| Contraste des six couleurs | Souris de préparation, écran et styles calculés | Remplir la position 1 pour chaque couleur ; mesurer le nom sur son fond non actif | Minimum 4,5:1 | 8,65:1 pour les six couleurs | réussi |

Bilan public : 8/8 contrôles du compteur réussis et un contrôle de contraste réussi (six mesures). Preuves : [compteur-public-2026-12-16.json](api/compteur-public-2026-12-16.json) et [contraste-public-2026-12-16.json](api/contraste-public-2026-12-16.json). Les mêmes scénarios ont été rejoués sur le site public ; ils ne sont pas de nouveaux scénarios indépendants. Formats mobiles émulés ; aucun appareil physique ni installation système testé.


## Indices dans le compteur — 16 décembre 2026

Demande : placer les nombres bien placées et mal placées dans le compteur, supprimer « Vous pouvez modifier votre proposition » et publier. Version locale SHA-256 a582ba874e4e82c8f0c16de964b13375860f4472699f1dea98ddd27dbc427733. Cache PWA v9. Les indices de la dernière proposition restent dans l’encadré après la fin ; une nouvelle partie les efface. Les messages d’erreur et de fin restent affichés sous le bouton.

| Contrôle | Conditions | Méthode | Attendu | Observé | Statut |
|---|---|---|---|---|---|
| Début de partie | Playwright headless, souris et lecture du rendu/DOM | Lire le compteur avant toute proposition. | Aucun indice affiché avant la première proposition. | Conforme | réussi |
| Indices dans le compteur | Playwright headless, souris et lecture du rendu/DOM | Saisir quatre couleurs, valider puis comparer aux indices de la ligne d’historique. | Les deux indices sont visibles dans l’encadré et conformes à l’historique. | Conforme | réussi |
| Ancienne phrase retirée | Playwright headless, souris et lecture du rendu/DOM | Lire le texte visible et le statut après validation. | Aucune phrase Vous pouvez modifier votre proposition ; aucun indice dupliqué sous le bouton. | Conforme | réussi |
| Refus d’une proposition vide | Playwright headless, souris et lecture du rendu/DOM | Cliquer Nouvelle partie puis valider les quatre positions vides. | Le refus vide ne crée ni résultat ni essai. | Conforme | réussi |
| Mise à jour du résultat | Playwright headless, souris et lecture du rendu/DOM | Valider de nouveau une proposition après une nouvelle partie. | Les indices du compteur correspondent à la dernière ligne. | Conforme | réussi |
| Disposition à 375 px | Playwright headless, souris et lecture du rendu/DOM | Régler la largeur, vérifier l’absence de débordement et prendre une capture. | Compteur et indices lisibles sans débordement horizontal. | Conforme | réussi |
| Disposition à 320 px | Playwright headless, souris et lecture du rendu/DOM | Régler la largeur, vérifier l’absence de débordement et prendre une capture. | Compteur et indices lisibles sans débordement horizontal. | Conforme | réussi |
| Nouvelle partie efface les indices | Playwright headless, souris et lecture du rendu/DOM | Cliquer Nouvelle partie après un essai. | Indices masqués et compteur remis à zéro. | Conforme | réussi |

Résultat local : 8/8 réussis. Preuve : [indices-local-2026-12-16.json](api/indices-local-2026-12-16.json). Capture 375 px examinée ; petits écrans émulés, aucun appareil physique. Publication autorisée, vérification publique à suivre.


### Vérification publique des indices dans le compteur — 16 décembre 2026

Commit publié : fc25e8fbd3b712dd68c973739b41adf3659cec3b. Déploiement Pages réussi, exécution 49770840581. Fichier servi identique à la version locale testée (SHA-256 a582ba874e4e82c8f0c16de964b13375860f4472699f1dea98ddd27dbc427733). Playwright headless, Edge 159.0.4402.55, site public https://raphromage.github.io/Mastermind/.

| Contrôle | Conditions | Méthode | Attendu | Observé | Statut |
|---|---|---|---|---|---|
| Début de partie | Playwright headless, souris et lecture du rendu/DOM | Lire le compteur avant toute proposition. | Aucun indice affiché avant la première proposition. | Conforme | réussi |
| Indices dans le compteur | Playwright headless, souris et lecture du rendu/DOM | Saisir quatre couleurs, valider puis comparer aux indices de la ligne d’historique. | Les deux indices sont visibles dans l’encadré et conformes à l’historique. | Conforme | réussi |
| Ancienne phrase retirée | Playwright headless, souris et lecture du rendu/DOM | Lire le texte visible et le statut après validation. | Aucune phrase Vous pouvez modifier votre proposition ; aucun indice dupliqué sous le bouton. | Conforme | réussi |
| Refus d’une proposition vide | Playwright headless, souris et lecture du rendu/DOM | Cliquer Nouvelle partie puis valider les quatre positions vides. | Le refus vide ne crée ni résultat ni essai. | Conforme | réussi |
| Mise à jour du résultat | Playwright headless, souris et lecture du rendu/DOM | Valider de nouveau une proposition après une nouvelle partie. | Les indices du compteur correspondent à la dernière ligne. | Conforme | réussi |
| Disposition à 375 px | Playwright headless, souris et lecture du rendu/DOM | Régler la largeur, vérifier l’absence de débordement et prendre une capture. | Compteur et indices lisibles sans débordement horizontal. | Conforme | réussi |
| Disposition à 320 px | Playwright headless, souris et lecture du rendu/DOM | Régler la largeur, vérifier l’absence de débordement et prendre une capture. | Compteur et indices lisibles sans débordement horizontal. | Conforme | réussi |
| Nouvelle partie efface les indices | Playwright headless, souris et lecture du rendu/DOM | Cliquer Nouvelle partie après un essai. | Indices masqués et compteur remis à zéro. | Conforme | réussi |

Bilan public : 8/8 réussis, zéro échec. Les scénarios locaux sont rejoués sur le site public ; ils ne constituent pas huit nouveaux scénarios indépendants. Preuve : [indices-public-2026-12-16.json](api/indices-public-2026-12-16.json). Formats 320/375 px émulés, aucun appareil physique.


## Fenêtre Règles du jeu depuis l’en-tête — 16 décembre 2026

Demande : publier uniquement le résultat de la requête sur les règles (précisée par l’utilisateur comme celle de 11h22). Un bouton à l’aspect de lien dans l’en-tête ouvre une fenêtre native contenant les sept règles et les deux exemples copiés depuis l’annexe. Fermeture par Fermer, Échap et clic extérieur ; boucle Tab/Maj+Tab et retour du focus. Consultation sans modifier la partie. Le contenu peut défiler sur mobile. Cache PWA v11.

Vérification locale préalable : 8/9 au premier contrôle, défaut de boucle Tab corrigé ; 9/9 au contrôle suivant, sur la version locale comprenant aussi les couleurs en attente. Les traces locales sont conservées localement. La présente publication est construite à partir de la version publique et n’inclut que l’ajout des règles. Vérification de la version publique ci-dessous après déploiement. Script : api/test-rules-dialog-headless.cjs.


### Vérification publique de la fenêtre de règles — 16 décembre 2026

Commit 703d7df7949da4eb1dea6eb687c3160cf8b45e78, déploiement GitHub Pages réussi (exécution 49776643438). Playwright headless, Edge 159.0.4402.55, URL https://raphromage.github.io/Mastermind/. SHA-256 du jeu servi : 71122ff9b1bb977bb68625110aa54fd6f095bbee69218ddecaac2a0344a08388.

| Contrôle | Conditions | Méthode | Attendu | Observé | Statut |
|---|---|---|---|---|---|
| Accès dans l’en-tête | Écran (DOM) | Vérifier le libellé, son emplacement et l’état initial. | Règles du jeu dans le header ; fenêtre initialement fermée. | Conforme | réussi |
| Ouverture à la souris et contenu | Souris et écran | Cliquer Règles du jeu puis comparer le texte à celui des enfants de l’annexe hors summary. | Fenêtre modale nommée avec les sept règles et les deux exemples exacts. | Conforme | réussi |
| Focus clavier contenu dans la fenêtre | Clavier Tab et Maj+Tab | Parcourir six fois Tab puis Maj+Tab ; examiner le focus. | Le focus reste dans la fenêtre modale. | Conforme | réussi |
| Fermeture par Échap | Clavier | Appuyer sur Échap. | Fenêtre fermée et focus rendu au lien de l’en-tête. | Conforme | réussi |
| Ouverture par Entrée et fermeture par bouton | Clavier et souris | Avec le lien focalisé, appuyer sur Entrée puis cliquer Fermer. | Ouverture au clavier, fermeture et retour du focus. | Conforme | réussi |
| Ouverture par Espace et clic extérieur | Clavier et souris | Appuyer sur Espace puis cliquer sur le fond hors fenêtre. | Fenêtre ouverte puis refermée sans action sur la partie. | Conforme | réussi |
| Partie et sélection préservées | Souris et écran | Choisir rouge puis bleu ; ouvrir et fermer les règles ; comparer compteur, saisie et historique. | Aucune remise à zéro ni consommation d’essai. | Conforme | réussi |
| Fenêtre lisible à 375 px | Souris et écran émulé | Régler 375 × 650 px ; ouvrir, défiler jusqu’au dernier exemple puis fermer. | Fenêtre dans l’écran, contenu défilable et bouton Fermer accessible. | Conforme | réussi |
| Fenêtre lisible à 320 px | Souris et écran émulé | Régler 320 × 650 px ; ouvrir, défiler jusqu’au dernier exemple puis fermer. | Fenêtre dans l’écran, contenu défilable et bouton Fermer accessible. | Conforme | réussi |

Bilan : 9/9 contrôles publics réussis. Les scénarios locaux sont rejoués sur la version publique dédiée à cette demande ; ce ne sont pas neuf scénarios nouveaux. Preuve : [regles-popup-public-2026-12-16.json](api/regles-popup-public-2026-12-16.json). Formats mobiles émulés, aucun lecteur d’écran ni appareil physique testé.


## Retrait de l’annexe inférieure — 16 décembre 2026

Demande : retirer l’annexe des règles communes située en bas du jeu puis publier. Le contenu HTML complet des sept règles et des deux exemples est transféré directement dans la fenêtre accessible depuis l’en-tête. Le bloc inférieur et son script de copie sont supprimés. Le transfert conserve le texte intégral des règles. Styles publics et moteur inchangés. Cache PWA v12. Contrôle local de la fenêtre : 9/9 réussi sur la version locale, avec absence de l’annexe et conservation du contenu ; contrôle public après déploiement ci-dessous.


### Vérification publique après retrait de l’annexe — 16 décembre 2026

Publication autorisée : commit f2f37d89fec72847a2f1b8e4a582ca2f91c17a1d. Déploiement GitHub Pages réussi, exécution 49777665490. Playwright headless, Edge 159.0.4402.55, URL https://raphromage.github.io/Mastermind/. SHA-256 du fichier servi : c6ba5bcbeb77c82946a7bbcb21fdc477df4774da41273947a7b95f57f8c15902.

| Contrôle | Conditions | Méthode | Attendu | Observé | Statut |
|---|---|---|---|---|---|
| Accès dans l’en-tête | Écran (DOM) | Vérifier le libellé, son emplacement et l’état initial. | Règles du jeu dans le header ; fenêtre initialement fermée. | Conforme | réussi |
| Ouverture à la souris et contenu | Souris et écran | Cliquer Règles du jeu ; vérifier les sept règles et les deux exemples conservés, sans annexe au bas de page. | Fenêtre modale nommée avec les sept règles et les deux exemples exacts. | Conforme | réussi |
| Focus clavier contenu dans la fenêtre | Clavier Tab et Maj+Tab | Parcourir six fois Tab puis Maj+Tab ; examiner le focus. | Le focus reste dans la fenêtre modale. | Conforme | réussi |
| Fermeture par Échap | Clavier | Appuyer sur Échap. | Fenêtre fermée et focus rendu au lien de l’en-tête. | Conforme | réussi |
| Ouverture par Entrée et fermeture par bouton | Clavier et souris | Avec le lien focalisé, appuyer sur Entrée puis cliquer Fermer. | Ouverture au clavier, fermeture et retour du focus. | Conforme | réussi |
| Ouverture par Espace et clic extérieur | Clavier et souris | Appuyer sur Espace puis cliquer sur le fond hors fenêtre. | Fenêtre ouverte puis refermée sans action sur la partie. | Conforme | réussi |
| Partie et sélection préservées | Souris et écran | Choisir rouge puis bleu ; ouvrir et fermer les règles ; comparer compteur, saisie et historique. | Aucune remise à zéro ni consommation d’essai. | Conforme | réussi |
| Fenêtre lisible à 375 px | Souris et écran émulé | Régler 375 × 650 px ; ouvrir, défiler jusqu’au dernier exemple puis fermer. | Fenêtre dans l’écran, contenu défilable et bouton Fermer accessible. | Conforme | réussi |
| Fenêtre lisible à 320 px | Souris et écran émulé | Régler 320 × 650 px ; ouvrir, défiler jusqu’au dernier exemple puis fermer. | Fenêtre dans l’écran, contenu défilable et bouton Fermer accessible. | Conforme | réussi |

9/9 contrôles publics réussis, dont absence du bloc rules-annex et du libellé de l’annexe en bas du jeu, sept règles et deux exemples préservés dans la fenêtre. Les scénarios locaux sont rejoués sur le site public ; ce ne sont pas neuf scénarios supplémentaires. Preuve : [regles-sans-annexe-public-2026-12-16.json](api/regles-sans-annexe-public-2026-12-16.json). Formats 320/375 px émulés ; aucun appareil physique ni lecteur d’écran testé.


## Rétablir les couleurs persistantes sur la version publique — 16 décembre 2026

Demande : rétablir les touches et positions dont les fonds correspondent aux couleurs indiquées et restent visibles lorsque choisies ou sélectionnées. Les fonds neutres de la version publique sont remplacés par les mêmes six teintes que les pions. La sélection utilise un contour sans changer le fond. Les textes sont blancs sur rouge/bleu/vert/violet, sombres sur jaune/orange. Opacité conservée en fin de partie, sans réactiver les commandes. Le compteur, la fenêtre des règles et le retrait de l’annexe restent tels que publiés ; seul le style des couleurs change. Cache PWA v13. Vérification publique après déploiement ci-dessous.


### Publication autorisée et vérification des couleurs restaurées — 16 décembre 2026

L’utilisateur a explicitement autorisé la publication après le refus automatique précédent. Commit d8da5f684bed5a2d8723b4787f5692dd45d20e62, déploiement GitHub Pages réussi, exécution 49779005280. Playwright headless, Edge 159.0.4402.55, URL https://raphromage.github.io/Mastermind/. SHA-256 du fichier servi : e1d4e98e0ed780e2d42109b33566ef7973475668dadda118ee9c67eb22532061.

| Contrôle | Conditions | Méthode | Attendu | Observé | Statut |
|---|---|---|---|---|---|
| Couleur persistante : Rouge | Playwright headless, souris/clavier selon méthode, écran et styles calculés | Comparer la touche au pion ; choisir la couleur ; sélectionner, survoler, focaliser puis désélectionner la position. Mesurer le contraste du nom. | Même fond nommé dans la touche, le pion et la position, y compris active ; texte au moins 4,5:1. | Rouge : fond exact conservé ; contraste 4.57:1. | réussi |
| Couleur persistante : Bleu | Playwright headless, souris/clavier selon méthode, écran et styles calculés | Comparer la touche au pion ; choisir la couleur ; sélectionner, survoler, focaliser puis désélectionner la position. Mesurer le contraste du nom. | Même fond nommé dans la touche, le pion et la position, y compris active ; texte au moins 4,5:1. | Bleu : fond exact conservé ; contraste 4.57:1. | réussi |
| Couleur persistante : Vert | Playwright headless, souris/clavier selon méthode, écran et styles calculés | Comparer la touche au pion ; choisir la couleur ; sélectionner, survoler, focaliser puis désélectionner la position. Mesurer le contraste du nom. | Même fond nommé dans la touche, le pion et la position, y compris active ; texte au moins 4,5:1. | Vert : fond exact conservé ; contraste 4.62:1. | réussi |
| Couleur persistante : Jaune | Playwright headless, souris/clavier selon méthode, écran et styles calculés | Comparer la touche au pion ; choisir la couleur ; sélectionner, survoler, focaliser puis désélectionner la position. Mesurer le contraste du nom. | Même fond nommé dans la touche, le pion et la position, y compris active ; texte au moins 4,5:1. | Jaune : fond exact conservé ; contraste 10.63:1. | réussi |
| Couleur persistante : Orange | Playwright headless, souris/clavier selon méthode, écran et styles calculés | Comparer la touche au pion ; choisir la couleur ; sélectionner, survoler, focaliser puis désélectionner la position. Mesurer le contraste du nom. | Même fond nommé dans la touche, le pion et la position, y compris active ; texte au moins 4,5:1. | Orange : fond exact conservé ; contraste 6.52:1. | réussi |
| Couleur persistante : Violet | Playwright headless, souris/clavier selon méthode, écran et styles calculés | Comparer la touche au pion ; choisir la couleur ; sélectionner, survoler, focaliser puis désélectionner la position. Mesurer le contraste du nom. | Même fond nommé dans la touche, le pion et la position, y compris active ; texte au moins 4,5:1. | Violet : fond exact conservé ; contraste 4.56:1. | réussi |
| Choix au clavier et conservation après validation | Playwright headless, souris/clavier selon méthode, écran et styles calculés | Nouvelle partie, Tab jusqu’à rouge, Espace quatre fois puis Valider. | Quatre positions rouges ; la couleur reste après la proposition. | Conforme | réussi |
| Couleurs sur petit écran 375 px | Playwright headless, souris/clavier selon méthode, écran et styles calculés | Régler la largeur puis saisir quatre couleurs différentes et capturer le rendu. | Fonds exacts conservés, absence de débordement horizontal. | Conforme | réussi |
| Couleurs sur petit écran 320 px | Playwright headless, souris/clavier selon méthode, écran et styles calculés | Régler la largeur puis saisir quatre couleurs différentes et capturer le rendu. | Fonds exacts conservés, absence de débordement horizontal. | Conforme | réussi |
| Fin de partie et remise à zéro | Playwright headless, souris/clavier selon méthode, écran et styles calculés | Valider dix propositions rouges reconnues fausses, vérifier les couleurs des commandes désactivées puis recommencer. | Les couleurs restent visibles à la fin ; nouvelle partie vide les positions. | Conforme | réussi |

Bilan public : 10/10 réussis. Les fonds correspondent exactement aux six couleurs et restent identiques lorsque la position est active, survolée, focalisée ou désélectionnée ; conservation après validation et fin de partie. Contraste minimal des noms : 4,56:1. Capture 375 px publique examinée. Preuve : [couleurs-retablies-public-2026-12-16.json](api/couleurs-retablies-public-2026-12-16.json). Écrans mobiles émulés ; aucun appareil physique ni audit complet d’accessibilité. Ces dix scénarios reprennent ceux du contrôle local, sans les compter comme de nouveaux scénarios indépendants.

## 17 décembre 2026 — Accès au jeu après déplacement des fichiers de remise

Contrôle local avec Edge/Chromium 159 en mode headless, sur la version préparée pour GitHub. La page d’entrée mène au jeu dans `rendu jalon1/` avec ses paramètres et son ancre. Les deux anciens fichiers sont absents de la racine et le document Word reste accessible dans le dossier de remise. Le guide et son QR se chargent. Une proposition vide est refusée sans essai, une proposition complète ajoute une ligne et le redémarrage remet le compteur à zéro. Après coupure du réseau, le service worker permet l’ouverture depuis la page principale et redirige l’ancienne adresse de lancement. Tous ces contrôles ont réussi.

Contrôles Node réussis : PWA 10/10, contrat de test 50/50, choix de couleurs 10/10, sept scénarios ciblés, historique et 6 561 comparaisons d’indices. La coupure réseau a été vérifiée dans le navigateur de test, sans installation sur un appareil physique.

## 17 décembre 2026 — Vérifier le retour du jeu à la racine

Edge/Chromium 159 en mode headless. L’adresse principale ouvre Jeu_Mastermind.html avec ses paramètres et son ancre. Le guide et son QR se chargent. Une proposition valide remplit l’historique et Nouvelle partie le réinitialise. Le lancement hors connexion réussit depuis l’adresse principale et depuis le raccourci PWA d’origine après activation du cache.

La copie HTML et le document Word restent accessibles dans le dossier de remise. Les suites Node du cache, du moteur, des règles, de la palette et de l’historique réussissent.
