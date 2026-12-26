---
mot: "CATFILE"
titre: "git cat-file"
niveau: 3
voir_aussi: [HASHOBJECT, LSTREE]
docs:
  - titre: "Documentation Git – git cat-file"
    url: https://git-scm.com/docs/git-cat-file
defis:
  - affirmation: "`cat-file` modifie l'objet lu."
    reponse: faux
    explication: "Il ne fait que lire."
    phrase: "Ouvrir les fichiers compressés directement."
  - affirmation: "`--batch` traite une liste."
    reponse: vrai
    explication: "`-t` donne le type."
    phrase: "`-t` donne le type."
---

## Définition

**`git cat-file`** **lit un objet** : type, taille ou contenu.

## Analogie

La loupe posée sur une pièce du coffre.

## En pratique

```bash
git cat-file -t HEAD
git cat-file -p HEAD
```

## Pièges courants

- Ouvrir les fichiers compressés directement.
- Oublier le mode batch dans une boucle.

## À retenir

- `-t` donne le type.
- `-p` affiche lisiblement.
