---
mot: "FOLLOW"
titre: "Option --follow"
niveau: 3
voir_aussi: [WALK, PICKAXE]
docs:
  - titre: "Documentation Git – Option --follow"
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "Git note chaque renommage dans le commit."
    reponse: faux
    explication: "Il le devine."
    phrase: "L'utiliser sur plusieurs fichiers."
  - affirmation: "`-M` détecte aussi les déplacements."
    reponse: vrai
    explication: "Il vaut pour un seul fichier."
    phrase: "Il vaut pour un seul fichier."
---

## Définition

**`--follow`** continue l'histoire d'un fichier **à travers ses renommages**.

## Analogie

Suivre quelqu'un qui a changé d'adresse.

## En pratique

```bash
git log --follow --oneline -- src/panier.js
```

## Pièges courants

- L'utiliser sur plusieurs fichiers.
- Croire que Git enregistre les renommages.

## À retenir

- Il vaut pour un seul fichier.
- Le renommage est déduit du contenu.
