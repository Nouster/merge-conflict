---
mot: COLLABORATION
titre: Collaboration
niveau: 2
voir_aussi: [APPROVER, MERGE, FORK, CONFLICT]
docs:
  - titre: Pro Git – Contribution à un projet
    url: https://git-scm.com/book/fr/v2/Git-distribué-Contribution-à-un-projet
defis:
  - affirmation: "Git suffit à bien collaborer, sans règles d'équipe."
    reponse: faux
    explication: "L'outil aide, mais la collaboration repose sur des règles partagées : branches, revues, messages."
    phrase: "Tout fusionner dans `main` sans revue : plus personne ne comprend l'ensemble du code."
  - affirmation: "Des PR courtes et des revues rapides facilitent la collaboration."
    reponse: vrai
    explication: "Moins de conflits et de retours en arrière."
    phrase: "Petites PR, retours rapides."
---

## Définition

La **collaboration** est le fait de **travailler à plusieurs sur le même code** : branches, pull requests, revues, conventions. Git fournit les outils ; **les règles d'équipe** en font une méthode.

## Analogie

Un orchestre : chacun joue sa partition, mais il faut un tempo commun.

## En pratique

```bash
git switch -c feature/panier
git push -u origin feature/panier
gh pr create --fill          # propose le travail à l'équipe
```

## Pièges courants

- Tout fusionner dans `main` sans revue : plus personne ne comprend l'ensemble du code.
- Des branches qui vivent des semaines : les conflits s'accumulent.

## À retenir

- Branches, revues, règles communes.
- Petites PR, retours rapides.
