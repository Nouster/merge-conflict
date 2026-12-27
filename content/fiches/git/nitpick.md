---
mot: "NITPICK"
titre: "Remarque de détail"
niveau: 2
voir_aussi: [LGTM, FOLLOWUP]
docs:
  - titre: "Documentation référence – Remarque de détail"
    url: https://google.github.io/eng-practices/review/reviewer/comments.html
defis:
  - affirmation: "Un nitpick exige toujours une correction."
    reponse: faux
    explication: "Il reste facultatif."
    phrase: "Bloquer une fusion pour des broutilles."
  - affirmation: "Un linter évite beaucoup de ces remarques."
    reponse: vrai
    explication: "Elle ne bloque pas."
    phrase: "Elle ne bloque pas."
---

## Définition

Un **nitpick** est une **petite remarque** facultative en relecture.

## Analogie

La poussière signalée sur un meuble propre.

## En pratique

```bash
gh pr review 12 --comment -b "nit: renommer total"
```

## Pièges courants

- Bloquer une fusion pour des broutilles.
- Ne laisser que des broutilles et rater le bug.

## À retenir

- Elle ne bloque pas.
- Le préfixe `nit:` l'annonce.
