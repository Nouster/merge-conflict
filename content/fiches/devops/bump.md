---
mot: BUMP
titre: "Bump de version"
niveau: 1
voir_aussi: [LINTER, NOTES, POM]
docs:
  - titre: "npm Docs – Bump de version"
    url: https://docs.npmjs.com/cli/commands/npm-version
defis:
  - affirmation: "Le chiffre augmenté dit la nature du changement."
    reponse: vrai
    explication: "Le chiffre changé dit la nature du changement."
    phrase: "Augmenter le numéro de version."
  - affirmation: "On peut réutiliser un numéro de version déjà publié."
    reponse: faux
    explication: "Réutiliser un numéro déjà publié trompe les utilisateurs."
    phrase: "Le numéro choisi n'est pas libre : il annonce si la compatibilité change."
---

## Définition

**Bumper** une version, c'est augmenter son numéro avant une livraison. Le chiffre changé dit la nature du changement.

## Analogie

Changer le numéro d'édition d'un livre réimprimé.

## En pratique

```bash
npm version patch   # 2.4.0 devient 2.4.1
```

## Pièges courants

- Le numéro choisi n'est pas libre : il annonce si la compatibilité change.
- Réutiliser un numéro déjà publié trompe les utilisateurs.

## À retenir

- Augmenter le numéro de version.
- Un numéro publié ne se réutilise pas.
