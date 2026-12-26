---
mot: "ONELINE"
titre: "git log --oneline"
niveau: 1
voir_aussi: ["LOG", "SHORT"]
docs:
  - titre: "Documentation Git – git log --oneline"
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "`--oneline` affiche aussi l'auteur et la date."
    reponse: faux
    explication: "Il n'affiche que l'empreinte et le titre."
    phrase: "S'attendre à voir l'auteur et la date : ce format ne les montre pas."
  - affirmation: "On peut le combiner avec `--graph`."
    reponse: vrai
    explication: "`--oneline` donne une ligne par commit."
    phrase: "`--oneline` donne une ligne par commit."
---

## Définition

**`git log --oneline`** résume **chaque commit sur une ligne** : empreinte courte et titre.

## Analogie

La table des matières d'un journal.

## En pratique

```bash
git log --oneline
git log --oneline --graph --all
```

## Pièges courants

- S'attendre à voir l'auteur et la date : ce format ne les montre pas.
- Confondre avec `git status --short`.

## À retenir

- `--oneline` donne une ligne par commit.
- Il montre empreinte courte et titre.
