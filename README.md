# Mastermind

## Fichiers du jalon 1

- Le fichier du jeu et le document de remise sont dans le [dossier rendu jalon1](rendu%20jalon1/). [Jouer au Mastermind](https://raphromage.github.io/Mastermind/).
- `index.html` conserve l’accès par l’adresse habituelle en redirigeant vers le jeu renommé.
- Pour jouer hors connexion, ouvrir `rendu jalon1/jalon-1.html` directement depuis une copie du dépôt.
- Dans les consignes, `jalon-1` est le nom d’un tag Git qui doit repérer un commit précis. Le renommage du fichier demandé ici est une opération distincte.
- [Tags du dépôt](https://github.com/Raphromage/Mastermind/tags) : vérifier que le tag `jalon-1` pointe sur la version de la racine à remettre. Le résultat de la création est indiqué dans la restitution de cette demande.
- Le dossier `rendu/` conserve sa copie indépendante et n’est pas modifié par ce renommage.

## Annexe — Règles communes

L’interface affiche en permanence dix lignes numérotées. Chaque proposition valide remplit la ligne suivante avec ses couleurs et ses indices ; une proposition refusée ne remplit aucune ligne. Les emplacements non utilisés restent visibles, y compris après une victoire anticipée. « Nouvelle partie » vide les dix lignes. Contrôle de ce comportement : `node api/test-history.cjs` (DOM simulé).

Pour composer une proposition, cliquez sur les six boutons de couleur : chaque clic remplit la position active puis sélectionne la suivante. Après la quatrième, la sélection revient à la première. Pour corriger une couleur, cliquez sur sa position puis choisissez une autre couleur. Les couleurs peuvent se répéter. La proposition est envoyée uniquement avec « Valider la proposition ». Les boutons portent des noms et sont accessibles avec Tab, puis Entrée ou Espace. Contrôle simulé : `node api/test-palette.cjs`.

Cette variante pédagogique s’inspire du [Mastermind](https://instructions.hasbro.com/fr-fr/instruction/mastermind-board-game-for-families-and-kids-the-classic-code-cracking-game-family-gifts-family-games). Pour le projet, les règles ci-dessous font foi ; elles ne reprennent pas toutes les variantes commerciales.

1. La palette est commune : rouge, bleu, vert, jaune, orange, violet. Au début, l’application choisit au hasard quatre de ces couleurs, avec répétitions possibles. Cette combinaison reste fixe et cachée.
2. La personne dispose de dix essais. Chaque proposition comporte quatre couleurs ordonnées de gauche à droite, modifiables avant validation.
3. Une proposition incomplète ou contenant une couleur non autorisée est refusée avec une explication, sans consommer d’essai ni modifier l’historique.
4. Chaque proposition valide consomme un essai. La proposition et ses indices restent consultables jusqu’à la nouvelle partie.
5. L’indice donne deux nombres : couleurs bien placées et couleurs présentes mais mal placées. Comptez d’abord les bien placées, puis les mal placées parmi les occurrences restantes. Chaque occurrence du secret et de la proposition compte au maximum une fois. Les indices ne désignent pas les positions concernées.
6. Quatre couleurs bien placées donnent la victoire, même au dixième essai. Après dix propositions sans victoire, la partie est perdue.
7. Après victoire ou défaite, les propositions ne changent plus la partie. « Nouvelle partie » choisit un code et remet à zéro les essais, l’historique et les indices.

## Deux exemples d’indices

Secret : rouge – bleu – vert – jaune.

Proposition : rouge – vert – bleu – orange.

Résultat : 1 couleur bien placée et 2 mal placées.

Secret : rouge – rouge – bleu – vert.

Proposition : rouge – rouge – rouge – rouge.

Résultat : 2 couleurs bien placées et 0 mal placée. Les deux rouges supplémentaires ne comptent pas.

## Test automatisé — Secret rouge–rouge–bleu–vert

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

**Portée :** tests automatisés du moteur, exécutés avec `node api/test-secret.cjs` en local. Il ne s’agit pas d’une partie jouée dans le navigateur. Le code secret du site GitHub Pages n’a pas été modifié.

## Installer Mastermind Couleurs sur téléphone ou ordinateur

[Ouvrir le jeu et le guide d’installation](https://raphromage.github.io/Mastermind/?installer=1).

![QR code vers Mastermind et son guide](pwa/qr-mastermind.png)

- **Nom de l’application :** Mastermind Couleurs ; nom court sur l’icône : Mastermind.
- **Icône personnalisée :** quatre pions colorés, source vectorielle dans `pwa/icons/mastermind.svg`, PNG 192 et 512 pixels, variante maskable et icône Apple 180 pixels.
- **Android / ordinateur :** utiliser « Installer l’application » lorsque le navigateur le propose, ou son menu d’installation.
- **iPhone / iPad :** ouvrir dans Safari, Partager, Sur l’écran d’accueil, puis Ajouter. Si l’option « Ouvrir comme app web » apparaît, l’activer.
- Le QR pointe exactement vers `https://raphromage.github.io/Mastermind/?installer=1` ; le guide s’ouvre automatiquement. [Télécharger le PNG](pwa/qr-mastermind.png) ou [le SVG pour impression](pwa/qr-mastermind.svg).
- Une première ouverture en ligne prépare le jeu hors connexion. Le statut du guide indique quand cette préparation est terminée.
- Une nouvelle ouverture démarre une nouvelle partie ; la PWA ne sauvegarde pas la partie en cours. L’installation ne nécessite ni compte ni boutique.

### Fonctionnement technique et entretien

`pwa/manifest.webmanifest` définit le nom, l’identité `/Mastermind/`, la portée relative au dossier du dépôt, le lancement et l’affichage autonome. `pwa/pwa.js` propose l’installation seulement si le navigateur la prend en charge et laisse toujours un guide manuel. `pwa/sw.js` précache le jeu et ses actifs ; il essaie le réseau puis utilise sa copie locale en cas d’échec. Son nettoyage ne touche que les caches de cette application.

Lors d’une prochaine modification des fichiers hors connexion, incrémenter la version de cache dans `pwa/sw.js`. Les chemins des actifs restent relatifs afin de fonctionner sous `/Mastermind/`. Le serveur de production est GitHub Pages en HTTPS ; le jeu reste aussi jouable comme fichier HTML sans installation, mais l’installation PWA et le service worker nécessitent HTTPS ou localhost.

### Vérifications PWA du 2 décembre 2026

- 10/10 contrôles Node du manifeste, des dimensions des icônes et du worker en réseau simulé réussis.
- 6/6 contrôles navigateur locaux du manifeste, des images, du guide et du précache réel réussis.
- Serveur local arrêté, page du jeu rechargée depuis le cache, puis proposition validée : compteur 1/10 et une entrée historique.
- Contrôle mobile : guide et QR lisibles, aucun débordement horizontal observé.
- QR généré par qrcode et décodé indépendamment par zxing-cpp : adresse exacte confirmée.
- Non-régression : 6 561 comparaisons des indices et sept scénarios ciblés réussis.
- L’installation finale dans les lanceurs Android, iOS, Windows et macOS reste à essayer sur appareils réels ; les navigateurs ne proposent pas tous le même parcours.

Preuves : [pwa/pwa-node-results.json](pwa/pwa-node-results.json), [pwa/pwa-browser-local.json](pwa/pwa-browser-local.json), [pwa/pwa-offline-local.json](pwa/pwa-offline-local.json), [pwa/qr-verification.json](pwa/qr-verification.json).

Références techniques : [installation PWA, MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable), [service workers, MDN](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers), [écran d’accueil iPhone, Apple](https://support.apple.com/guide/iphone/bookmark-a-website-iph42ab2f3a7/ios).


### Publication et contrôle sur GitHub Pages

- **Version publiée :** [4f21ae3](https://github.com/Raphromage/Mastermind/commit/4f21ae34fa9aabea2943a918972da4dd7242228c).
- **Résultats du 2 décembre 2026 :** 6/6 contrôles PWA publics réussis, avec service worker actif.
- **Parcours du QR :** l’adresse publique avec installer=1 redirige vers le jeu, ouvre le guide et affiche le statut hors connexion prêt.
- **Preuves publiques :** [pwa/pwa-published-results.json](pwa/pwa-published-results.json).
- **Installation sur appareils réels :** non exécutée pendant ce contrôle. Vérifier la confirmation système, le nom, l’icône et le lancement autonome sur les appareils cibles.


## Organisation des fichiers — 2 décembre 2026

- api/ : scripts et résultats des tests du jeu.
- pwa/ : manifeste, installation, icônes, QR code, service worker et contrôles PWA.
- Le jeu se trouve dans `rendu jalon1/jalon-1.html`. Sa page d’entrée `index.html` reste à la racine.
- Le petit fichier sw.js de la racine charge pwa/sw.js pour conserver la portée du service worker sur tout le jeu. L’identité de l’application et l’adresse publique restent identiques ; le cache passe à v3.
- Contrôles depuis la racine du projet : node api/check-rules.cjs, node api/test-secret.cjs et node pwa/test-pwa.cjs. La page pwa/tests-pwa.html est accessible via un serveur local ou HTTPS.
- Cette réorganisation est publiée sur GitHub avec autorisation. Les résultats du contrôle après déploiement figurent dans Tests réalisés.md.
