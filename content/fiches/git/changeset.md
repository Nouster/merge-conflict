---
mot: "CHANGESET"
titre: "Changeset"
niveau: 3
voir_aussi: [FIX, BACKPORT]
docs:
  - titre: "Documentation GitHub – Changeset"
    url: https://github.com/changesets/changesets
defis:
  - affirmation: "Un changeset publie aussitôt le paquet."
    reponse: faux
    explication: "Il prépare la publication."
    phrase: "Oublier d'en ajouter un à une correction."
  - affirmation: "Chaque fichier décrit un changement."
    reponse: vrai
    explication: "Il est versionné avec le code."
    phrase: "Il est versionné avec le code."
---

## Définition

Un **changeset** **note un changement et la version** à monter, à publier plus tard.

## Analogie

Le bon de livraison glissé dans le carton.

## En pratique

```bash
npx changeset add
npx changeset version
```

## Pièges courants

- Oublier d'en ajouter un à une correction.
- Choisir une version mineure pour une rupture.

## À retenir

- Il est versionné avec le code.
- Il alimente le changelog.
