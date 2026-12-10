---
mot: INDEX
titre: Index
niveau: 1
voir_aussi: [ADD, STAGED, COMMIT, STATUS]
docs:
  - titre: Documentation Git – git add
    url: https://git-scm.com/docs/git-add
defis:
  - affirmation: "`git commit` enregistre tous les fichiers modifiés, même ceux qu'on n'a pas ajoutés."
    reponse: faux
    explication: "Il n'enregistre que ce qui est dans l'index."
    phrase: "Modifier un fichier après `git add` : c'est l'ancienne version qui part au commit, il faut relancer `git add`."
  - affirmation: "`git add` copie l'état d'un fichier dans l'index."
    reponse: vrai
    explication: "C'est une photo du fichier à cet instant."
    phrase: "`git status` montre où l'on en est."
---

## Définition

L'**index** (ou *staging area*) est la **zone de préparation** du prochain commit : on y range, avec `git add`, exactement ce qu'on veut enregistrer.

## Analogie

Une valise qu'on fait avant le départ : on y met ce qu'on emporte, le reste reste à la maison.

## En pratique

```bash
git add index.html        # ce fichier entre dans l'index
git status                # « Changes to be committed »
git commit -m "Ajoute la page d'accueil"
```

## Pièges courants

- Modifier un fichier après `git add` : c'est l'ancienne version qui part au commit, il faut relancer `git add`.
- Croire que `git add` enregistre : seul le commit le fait.

## À retenir

- Le commit prend ce qui est dans l'index.
- `git status` montre où l'on en est.
