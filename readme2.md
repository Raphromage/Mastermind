# Mastermind

[Jouer sur GitHub Pages](https://raphromage.github.io/Mastermind/). Pour jouer depuis une copie du dépôt, ouvrir `Jeu_Mastermind.html`.

## Comment jouer

1. Cliquez sur les couleurs de la palette pour remplir les quatre positions. La sélection avance de gauche à droite. Pour corriger une couleur, cliquez sur sa position, puis sur la couleur voulue.
2. Cliquez sur « Valider la proposition ». Le compteur affiche les essais utilisés et les derniers indices. Chaque proposition valide remplit une des dix lignes de l’historique.
3. Utilisez les indices pour approcher du code. Le bouton « Règles du jeu » ouvre le détail des règles. Au clavier, utilisez Tab pour atteindre les commandes et Entrée ou Espace pour les activer.

### Choix fait avec Codex

Pour simplifier la saisie, nous avons remplacé les quatre listes déroulantes par une palette de six boutons et une sélection qui avance automatiquement. Quatre clics suffisent pour composer une proposition. En cas d’erreur, on peut reprendre une seule position et valider seulement quand on est prêt. [Journal de bord, palette cliquable du 9 décembre](Tableau%20de%20bord.md#9-décembre-2026--palette-de-couleurs-cliquables).

## Annexe — Règles communes

Cette variante pédagogique s’inspire du Mastermind de Hasbro. Pour ce projet, les règles ci-dessous font foi. [Règles de Hasbro](https://instructions.hasbro.com/fr-fr/instruction/mastermind-board-game-for-families-and-kids-the-classic-code-cracking-game-family-gifts-family-games).

1. Le jeu choisit au hasard un code de quatre couleurs parmi rouge, bleu, vert, jaune, orange et violet. Les répétitions sont possibles. Le code reste fixe et caché pendant la partie.
2. La personne dispose de dix essais. Chaque proposition comporte quatre couleurs ordonnées de gauche à droite, modifiables avant validation.
3. Une proposition incomplète ou contenant une couleur non autorisée est refusée avec une explication, sans consommer d’essai ni modifier l’historique.
4. Chaque proposition valide consomme un essai. La proposition et ses indices restent consultables jusqu’à la nouvelle partie.
5. L’indice donne deux nombres, les couleurs bien placées et les couleurs présentes mais mal placées. Comptez les bien placées en premier, puis les mal placées parmi les occurrences restantes. Chaque occurrence compte au maximum une fois. Les indices ne désignent pas les positions concernées.
6. Quatre couleurs bien placées donnent la victoire, même au dixième essai. Après dix propositions sans victoire, la partie est perdue.
7. Après la victoire ou la défaite, les propositions ne changent plus la partie. « Nouvelle partie » choisit un code et remet à zéro les essais, l’historique et les indices.

### Deux exemples d’indices

| Secret | Proposition | Résultat |
| --- | --- | --- |
| Rouge – bleu – vert – jaune | Rouge – vert – bleu – orange | 1 bien placée et 2 mal placées |
| Rouge – rouge – bleu – vert | Rouge – rouge – rouge – rouge | 2 bien placées et 0 mal placée. Les deux rouges supplémentaires ne comptent pas. |

## Tests du jeu et de l’API

| Test et version | Action | Résultat attendu | Résultat obtenu |
| --- | --- | --- | --- |
| Jeu sur GitHub Pages, commit `d8da5f6`, Playwright le 16 décembre 2026 | Ouvrir une nouvelle partie, atteindre Rouge avec Tab, appuyer quatre fois sur Espace et valider | Les quatre positions sont rouges et la couleur reste visible après validation | Résultat conforme, test réussi. [Contrôle navigateur](api/couleurs-retablies-public-2026-12-16.json) |
| API 0.2, cas T03, commit `b7228f0`, navigateur le 2 décembre 2026 | Imposer rouge–bleu–vert–jaune avec `startGame`, puis soumettre bleu–rouge–jaune–vert avec `submitGuess` | 0 bien placée, 4 mal placées, 1 essai et 1 entrée dans l’historique | Résultat conforme, cas T03 réussi dans une suite de 56 contrôles. [Résultats API](api/api-published-results.json) |

Les tableaux détaillés, dont le test du moteur avec le secret rouge–rouge–bleu–vert, sont dans [Tests réalisés](Tests%20r%C3%A9alis%C3%A9s.md).

## Correction vérifiée avant et après

**Même action dans les deux cas.** Lancer une partie, laisser les quatre positions vides et cliquer sur « Valider la proposition ». Le résultat attendu est un refus avec une instruction claire, un compteur à 0/10 et un historique vide.

| Version | Résultat documenté |
| --- | --- |
| Avant correction, [code du commit `01d0150`](https://github.com/Raphromage/Mastermind/blob/01d0150e7dc4a84d7d2f14fb1dca2fa607e34e1f/jalon-1.html#L150-L160) | Le refus et le compteur à zéro ont été signalés. Le message « Une couleur est invalide » ne disait pas de remplir les quatre positions. Le signalement ne précise pas la version de l’essai ni l’état de l’historique. |
| Après correction, [commit `aebe4d8`](https://github.com/Raphromage/Mastermind/commit/aebe4d88fd4307f25cd604be69d539e81f33030c) | Le contrôle manuel sur GitHub Pages a obtenu « Choisissez une couleur dans chacune des quatre positions avant de valider. », avec 0/10 essai utilisé et un historique vide. |

[Contrôle manuel consigné dans le journal des tests](Tests%20r%C3%A9alis%C3%A9s.md#publication-du-message-corrigé--2-décembre-2026).

## Installation et limites des tests

Ouvrez le [guide d’installation avec son QR code](https://raphromage.github.io/Mastermind/?installer=1). Une première ouverture en ligne prépare le cache pour jouer hors connexion. Les résultats des contrôles de l’installation et du cache sont dans [`pwa/`](pwa/).

- **Smartphone.** Affichage et saisie tactile vérifiés avec Playwright sur écran émulé. Le modèle et le résultat d’un essai sur un smartphone physique restent à documenter. L’ajout à l’écran d’accueil et le lancement autonome sur un appareil réel restent à vérifier.
- **Jeu d’un camarade.** Le journal du projet ne contient pas d’observation d’un test croisé. [Journal des tests](Tests%20r%C3%A9alis%C3%A9s.md).

## Fichiers de remise

- [Dossier de remise du jalon 1](rendu%20jalon1/) et [version du tag `jalon-1`](https://github.com/Raphromage/Mastermind/tree/jalon-1).
- [Journal de bord](Tableau%20de%20bord.md), [preuves de tests de l’API](api/) et [maquettes jouables](maquette/).
