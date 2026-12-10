---
mot: BLOB
titre: Blob
niveau: 3
voir_aussi: [TREE, HASH, PACKFILE, LOOSE]
docs:
  - titre: Pro Git – Les objets Git
    url: https://git-scm.com/book/fr/v2/Les-tripes-de-Git-Les-objets-de-Git
defis:
  - affirmation: "Un blob contient le nom du fichier et son contenu."
    reponse: faux
    explication: "Il ne contient que le contenu ; le nom est dans le tree qui le désigne."
    phrase: "Croire qu'un renommage de fichier crée un nouveau blob : le contenu est le même, seul le tree change."
  - affirmation: "Deux fichiers au contenu identique partagent le même blob."
    reponse: vrai
    explication: "Le hash dépend uniquement du contenu."
    phrase: "Deux fichiers identiques, un seul blob."
---

## Définition

Un **blob** est l'**objet Git qui stocke le contenu d'un fichier**, sans son nom ni son dossier. Il est **identifié par le hash de son contenu** : deux fichiers identiques n'en font qu'un.

## Analogie

Une page de texte rangée dans une boîte numérotée : la boîte n'a pas d'étiquette de nom, c'est le classeur qui la porte.

## En pratique

```bash
echo "salut" | git hash-object --stdin -w     # crée un blob et affiche son hash
git cat-file -p ce013625               # affiche le contenu du blob
git cat-file -t ce013625               # blob
```

## Pièges courants

- Croire qu'un renommage de fichier crée un nouveau blob : le contenu est le même, seul le tree change.
- Chercher le nom du fichier dans le blob : il n'y est pas.

## À retenir

- Contenu seul, identifié par son hash.
- Deux fichiers identiques, un seul blob.
