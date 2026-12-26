---
mot: "LSFILES"
titre: "git ls-files"
niveau: 3
voir_aussi: [LSTREE, ATTRIBUTES]
docs:
  - titre: "Documentation Git – git ls-files"
    url: https://git-scm.com/docs/git-ls-files
defis:
  - affirmation: "`git ls-files` affiche l'historique d'un fichier."
    reponse: faux
    explication: "Il liste des fichiers."
    phrase: "Le confondre avec `ls`."
  - affirmation: "`-s` donne les empreintes."
    reponse: vrai
    explication: "Il lit l'index."
    phrase: "Il lit l'index."
---

## Définition

**`git ls-files`** **liste les fichiers de l'index**.

## Analogie

L'inventaire de ce qui est suivi.

## En pratique

```bash
git ls-files
git ls-files -o --exclude-standard
```

## Pièges courants

- Le confondre avec `ls`.
- Oublier `--exclude-standard` avec `-o`.

## À retenir

- Il lit l'index.
- `-u` montre les conflits.
