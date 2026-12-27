---
mot: "REVERSE"
titre: "Ordre inversé"
niveau: 3
voir_aussi: [TOPO, WALK]
docs:
  - titre: "Documentation Git – Ordre inversé"
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "`--reverse` annule les commits."
    reponse: faux
    explication: "Il change l'ordre d'affichage."
    phrase: "Combiner avec `-n 1` pour chercher le premier commit."
  - affirmation: "Pratique pour relire une branche."
    reponse: vrai
    explication: "Il n'agit que sur l'affichage."
    phrase: "Il n'agit que sur l'affichage."
---

## Définition

**`--reverse`** affiche les commits **du plus ancien au plus récent**.

## Analogie

Lire un journal à partir de la première page.

## En pratique

```bash
git log --reverse --oneline main..idee
```

## Pièges courants

- Combiner avec `-n 1` pour chercher le premier commit.
- Croire qu'il réécrit l'historique.

## À retenir

- Il n'agit que sur l'affichage.
- La limite s'applique avant l'inversion.
