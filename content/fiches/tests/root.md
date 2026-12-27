---
mot: ROOT
titre: Racine
niveau: 2
voir_aussi: [TREE, NODE, CAUSE]
docs:
  - titre: Guide JUnit
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "La racine d'un arbre n'a pas de parent."
    reponse: vrai
    explication: "Tout le reste en descend."
    phrase: "Elle n'a pas de parent."
  - affirmation: "Corriger le symptôme visible suffit à régler une panne."
    reponse: faux
    explication: "La cause peut la reproduire."
    phrase: "Corriger le symptôme visible et laisser la cause racine."
---

## Définition

La racine est **le nœud de départ d'un arbre**, sans parent : moteur de tests, document ou dossier. Au figuré, la cause racine est l'origine d'une panne.

## Analogie

Le tronc d'un arbre généalogique : tout le monde en descend.

## En pratique

```text
moteur JUnit Jupiter          <- racine
└── PanierTest                <- classe
    ├── ajouteUnArticle()     <- test
    └── videLePanier()        <- test
```

## Pièges courants

- Corriger le symptôme visible et laisser la cause racine.
- Croire qu'un nœud racine a lui aussi un parent.

## À retenir

- Elle n'a pas de parent.
- Chercher la cause racine avant de corriger.
