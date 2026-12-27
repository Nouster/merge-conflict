---
mot: "ANNOTATE"
titre: "Annoter"
niveau: 2
voir_aussi: [SPLIT, RANGE]
docs:
  - titre: "Documentation Git – Annoter"
    url: https://git-scm.com/docs/git-annotate
defis:
  - affirmation: "`git annotate` ajoute des commentaires dans le fichier."
    reponse: faux
    explication: "Il ne modifie rien."
    phrase: "Chercher un coupable au lieu d'un contexte."
  - affirmation: "La sortie donne un commit par ligne."
    reponse: vrai
    explication: "Il montre l'auteur de chaque ligne."
    phrase: "Il montre l'auteur de chaque ligne."
---

## Définition

**`git annotate`** indique, comme `blame`, **qui a écrit chaque ligne**.

## Analogie

Les initiales en marge d'un manuscrit.

## En pratique

```bash
git annotate app.js
git blame app.js
```

## Pièges courants

- Chercher un coupable au lieu d'un contexte.
- Oublier qu'un simple reformatage change l'auteur affiché.

## À retenir

- Il montre l'auteur de chaque ligne.
- Il ressemble à `git blame`.
