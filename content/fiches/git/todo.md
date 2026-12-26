---
mot: "TODO"
titre: "Note TODO"
niveau: 1
voir_aussi: ["COMMENT", "TASK"]
docs:
  - titre: "Documentation GitHub – Note TODO"
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues
defis:
  - affirmation: "Git exécute les TODO."
    reponse: faux
    explication: "Ce sont de simples commentaires."
    phrase: "Laisser des TODO pendant des années."
  - affirmation: "`git grep TODO` les retrouve."
    reponse: vrai
    explication: "Un TODO décrit la tâche."
    phrase: "Un TODO décrit la tâche."
---

## Définition

Un **TODO** est une **note dans le code** pour signaler une tâche à faire.

## Analogie

Un post-it sur une prise à réparer.

## En pratique

```bash
git grep -n TODO
```

## Pièges courants

- Laisser des TODO pendant des années.
- Écrire un TODO sans dire quoi faire.

## À retenir

- Un TODO décrit la tâche.
- Un ticket suit mieux les gros sujets.
