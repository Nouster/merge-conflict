---
mot: "CHILD"
titre: "Commit enfant"
niveau: 2
voir_aussi: [ANCESTOR, DAG]
docs:
  - titre: "Documentation Git – Commit enfant"
    url: https://git-scm.com/docs/git-rev-list
defis:
  - affirmation: "Chaque commit enregistre ses enfants."
    reponse: faux
    explication: "Il enregistre ses parents."
    phrase: "Chercher dans un commit la liste de ses enfants."
  - affirmation: "Deux branches créent deux enfants."
    reponse: vrai
    explication: "Un commit peut avoir plusieurs enfants."
    phrase: "Un commit peut avoir plusieurs enfants."
---

## Définition

Un commit **enfant** est un commit qui a celui-ci pour **parent**.

## Analogie

Le descendant dans un arbre de famille.

## En pratique

```bash
git rev-list --children HEAD
```

## Pièges courants

- Chercher dans un commit la liste de ses enfants.
- Confondre enfant et parent.

## À retenir

- Un commit peut avoir plusieurs enfants.
- Il ne les mémorise pas.
