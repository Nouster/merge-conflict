---
mot: "CAT"
titre: "Commande cat"
niveau: 2
voir_aussi: [SHOW, INSPECT]
docs:
  - titre: "Documentation Git – Commande cat"
    url: https://git-scm.com/docs/git-cat-file
defis:
  - affirmation: "`cat` suffit à lire un objet compressé de Git."
    reponse: faux
    explication: "Il faut `git cat-file`."
    phrase: "Ouvrir un objet compressé avec `cat` seul."
  - affirmation: "`.git/HEAD` se lit avec `cat`."
    reponse: vrai
    explication: "`git cat-file -p` affiche un objet."
    phrase: "`git cat-file -p` affiche un objet."
---

## Définition

**`cat`** **affiche le contenu** d'un fichier ; `git cat-file` fait de même pour un objet Git.

## Analogie

Lire une page à voix haute.

## En pratique

```bash
cat .git/HEAD
git cat-file -p HEAD
```

## Pièges courants

- Ouvrir un objet compressé avec `cat` seul.
- Afficher un fichier de secrets à l'écran partagé.

## À retenir

- `git cat-file -p` affiche un objet.
- `-t` donne son type.
