---
mot: "CARET"
titre: "Accent circonflexe (^)"
niveau: 2
voir_aussi: [TILDE, RANGE]
docs:
  - titre: "Documentation Git – Accent circonflexe (^)"
    url: https://git-scm.com/docs/git-rev-parse
defis:
  - affirmation: "`HEAD^2` est le grand-parent."
    reponse: faux
    explication: "C'est le deuxième parent."
    phrase: "Le confondre avec le tilde sur une fusion."
  - affirmation: "`HEAD^` est le parent."
    reponse: vrai
    explication: "`^2` vise le deuxième parent."
    phrase: "`^2` vise le deuxième parent."
---

## Définition

Le signe **`^n`** choisit le **n-ième parent** d'un commit.

## Analogie

Choisir la branche maternelle ou paternelle.

## En pratique

```bash
git show HEAD^
git log HEAD^2 -1
```

## Pièges courants

- Le confondre avec le tilde sur une fusion.
- Oublier que certains shells demandent des guillemets.

## À retenir

- `^2` vise le deuxième parent.
- `^` seul vise le premier.
