---
mot: "FEEDBACK"
titre: "Feedback"
niveau: 2
voir_aussi: ["APPROVER", "NITPICK"]
docs:
  - titre: "Documentation – Feedback"
    url: https://google.github.io/eng-practices/review/reviewer/comments.html
defis:
  - affirmation: "Un feedback ne sert qu'à refuser une demande."
    reponse: faux
    explication: "Il sert à améliorer le travail."
    phrase: "Juger la personne au lieu du code."
  - affirmation: "Il porte sur le code, pas sur la personne."
    reponse: vrai
    explication: "Un retour utile est précis."
    phrase: "Un retour utile est précis."
---

## Définition

Un **feedback** est un **retour** fait sur un travail pour l'améliorer.

## Analogie

Les annotations d'un correcteur bienveillant.

## En pratique

```bash
gh pr review 12 --comment -b "Et si la liste est vide ?"
```

## Pièges courants

- Juger la personne au lieu du code.
- Oublier de remercier pour un retour.

## À retenir

- Un retour utile est précis.
- Il porte sur le code, pas sur la personne.
