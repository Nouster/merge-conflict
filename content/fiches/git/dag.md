---
mot: "DAG"
titre: "Graphe orienté acyclique"
niveau: 2
voir_aussi: [ANCESTOR, CHILD]
docs:
  - titre: "Documentation Git – Graphe orienté acyclique"
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "Un commit peut être son propre ancêtre."
    reponse: faux
    explication: "Le graphe n'a pas de cycle."
    phrase: "Imaginer l'historique comme une simple liste."
  - affirmation: "Une fusion a deux parents."
    reponse: vrai
    explication: "Chaque commit pointe vers ses parents."
    phrase: "Chaque commit pointe vers ses parents."
---

## Définition

Un **DAG** est un graphe à sens unique, **sans boucle** : la forme de l'historique Git.

## Analogie

Un arbre généalogique où nul n'est son propre ancêtre.

## En pratique

```bash
git log --graph --oneline --all
```

## Pièges courants

- Imaginer l'historique comme une simple liste.
- Croire qu'un commit connaît ses enfants.

## À retenir

- Chaque commit pointe vers ses parents.
- Aucune boucle n'est possible.
