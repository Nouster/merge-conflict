---
mot: "FOLLOWUP"
titre: "Suite à donner"
niveau: 2
voir_aussi: [NITPICK, TASKLIST]
docs:
  - titre: "Documentation GitHub – Suite à donner"
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue
defis:
  - affirmation: "Un follow-up bloque la fusion d'origine."
    reponse: faux
    explication: "Il vient après."
    phrase: "Promettre une suite sans ouvrir de ticket."
  - affirmation: "Un ticket garde la trace."
    reponse: vrai
    explication: "La suite se note dans un ticket."
    phrase: "La suite se note dans un ticket."
---

## Définition

Un **follow-up** est un travail **à faire ensuite**, noté pour ne pas l'oublier.

## Analogie

Le post-it « à reprendre ».

## En pratique

```bash
gh issue create --title "Suite du panier" --body "Après #12"
```

## Pièges courants

- Promettre une suite sans ouvrir de ticket.
- Repousser un vrai bug en suite facultative.

## À retenir

- La suite se note dans un ticket.
- Il renvoie au travail d'origine.
