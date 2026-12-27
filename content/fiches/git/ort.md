---
mot: "ORT"
titre: "Stratégie ort"
niveau: 3
voir_aussi: [OCTOPUS, ONTO]
docs:
  - titre: "Documentation Git – Stratégie ort"
    url: https://git-scm.com/docs/git-merge-strategies
defis:
  - affirmation: "ort fusionne plus de deux branches à la fois."
    reponse: faux
    explication: "C'est octopus."
    phrase: "Confondre stratégie et option de stratégie."
  - affirmation: "Elle a remplacé recursive."
    reponse: vrai
    explication: "Elle fusionne deux branches."
    phrase: "Elle fusionne deux branches."
---

## Définition

**ort** est la **stratégie de fusion par défaut** de Git.

## Analogie

Le moteur neuf sous le même capot.

## En pratique

```bash
git merge -s ort idee
git merge -X theirs idee
```

## Pièges courants

- Confondre stratégie et option de stratégie.
- Forcer `theirs` sans relire.

## À retenir

- Elle fusionne deux branches.
- Elle gère les renommages.
