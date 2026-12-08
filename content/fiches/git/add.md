---
mot: ADD
titre: git add (index)
niveau: 1
voir_aussi: [COMMIT, STATUS, DIFF, STASH]
docs:
  - titre: Documentation Git – git add
    url: https://git-scm.com/docs/git-add
defis:
  - affirmation: "Un fichier modifié après `git add` est automatiquement pris dans le prochain commit."
    reponse: faux
    explication: "Il faut l'ajouter à nouveau : l'index garde la version du moment du `add`."
    phrase: "Oublier qu'un fichier modifié après `add` doit être ajouté à nouveau."
  - affirmation: "`git add -p` permet de choisir les morceaux d'un fichier à indexer."
    reponse: vrai
    explication: "Pratique pour des commits précis."
    phrase: "`git add -p` pour des commits précis."
---

## Définition

**`git add`** place des modifications dans l'**index** (*staging area*) : ce sont elles qui iront dans le prochain commit. On peut ajouter un fichier entier, un dossier, ou seulement certaines parties d'un fichier avec `-p`, pour faire des commits précis.

## Analogie

Mettre des articles dans son panier avant de passer en caisse : on choisit exactement ce qu'on achète, et on peut encore en retirer.

## En pratique

```bash
git add src/Panier.java          # un fichier
git add -p src/Facture.java      # choisir morceau par morceau
git restore --staged README.md   # retirer de l'index
git status
```

## Pièges courants

- `git add .` sans regarder : on embarque des fichiers de configuration locale ou des secrets.
- Oublier qu'un fichier modifié après `add` doit être ajouté à nouveau.
- Ne pas avoir de `.gitignore` : les fichiers compilés finissent dans le dépôt.

## À retenir

- L'index prépare le prochain commit.
- `git add -p` pour des commits précis.
- Toujours vérifier avec `git status`.
