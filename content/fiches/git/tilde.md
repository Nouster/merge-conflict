---
mot: "TILDE"
titre: "Tilde (~)"
niveau: 2
voir_aussi: [CARET, RANGE]
docs:
  - titre: "Documentation Git – Tilde (~)"
    url: https://git-scm.com/docs/git-rev-parse
defis:
  - affirmation: "`HEAD~2` désigne le deuxième parent d'une fusion."
    reponse: faux
    explication: "Il remonte de deux générations."
    phrase: "Confondre `HEAD~2` et `HEAD^2`."
  - affirmation: "`HEAD~1` et `HEAD^` sont le même commit."
    reponse: vrai
    explication: "`HEAD~2` est le grand-parent."
    phrase: "`HEAD~2` est le grand-parent."
---

## Définition

Le **tilde** `~n` remonte de **n générations** en suivant toujours le premier parent.

## Analogie

Remonter sa lignée de père en père.

## En pratique

```bash
git show HEAD~2
git reset --soft HEAD~1
```

## Pièges courants

- Confondre `HEAD~2` et `HEAD^2`.
- Compter le commit courant comme une génération.

## À retenir

- `HEAD~2` est le grand-parent.
- `HEAD~1` est le parent.
