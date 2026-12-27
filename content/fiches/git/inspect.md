---
mot: "INSPECT"
titre: "Examiner"
niveau: 2
voir_aussi: [SHOW, STAT]
docs:
  - titre: "Documentation Git – Examiner"
    url: https://git-scm.com/docs/git-show
defis:
  - affirmation: "Examiner un commit le modifie."
    reponse: faux
    explication: "La lecture ne change rien."
    phrase: "Modifier avant d'avoir regardé."
  - affirmation: "`git cat-file -p` affiche un objet brut."
    reponse: vrai
    explication: "`git show` détaille un commit."
    phrase: "`git show` détaille un commit."
---

## Définition

**Inspecter**, c'est **examiner un objet** du dépôt : un commit, un tag, un fichier à une date donnée.

## Analogie

La loupe de l'enquêteur.

## En pratique

```bash
git show a1b2c3
git cat-file -p HEAD
```

## Pièges courants

- Modifier avant d'avoir regardé.
- Se fier au seul titre d'un commit.

## À retenir

- `git show` détaille un commit.
- Regarder ne change rien au dépôt.
