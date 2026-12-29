---
mot: TREE
titre: Tree
niveau: 2
voir_aussi: [BLOB, HASH, SNAPSHOT]
docs:
  - titre: Pro Git – Les objets Git
    url: https://git-scm.com/book/fr/v2/Les-tripes-de-Git-Les-objets-de-Git
defis:
  - affirmation: "Un commit contient directement les fichiers du projet."
    reponse: faux
    explication: "Il pointe vers un tree racine, qui désigne les fichiers et sous-dossiers."
    phrase: "Croire qu'un dossier vide est stocké : un tree vide n'est pas conservé dans un commit."
  - affirmation: "Un tree associe des noms à des blobs et à d'autres trees."
    reponse: vrai
    explication: "C'est ainsi que Git représente l'arborescence."
    phrase: "Un commit pointe vers un seul tree racine."
---

## Définition

Un **tree** est l'**objet Git qui représente un dossier** : une liste de noms associés à des **blobs** (fichiers) ou à d'autres **trees** (sous-dossiers). Le **working tree**, lui, est le dossier des fichiers que tu modifies.

## Analogie

Un sommaire : il liste les chapitres et dit à quelle page les trouver.

## En pratique

```bash
git ls-tree HEAD
# 100644 blob 3b18e51  README.md
# 040000 tree 9a8f2c1  src
git cat-file -p HEAD^{tree}      # même chose, depuis le commit
```

## Pièges courants

- Croire qu'un dossier vide est stocké : un tree vide n'est pas conservé dans un commit.
- Oublier que le renommage d'un dossier change son tree, donc le hash du commit.

## À retenir

- Dossier = tree, fichier = blob.
- Un commit pointe vers un seul tree racine.
