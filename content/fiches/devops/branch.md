---
mot: BRANCH
titre: "Branche"
niveau: 1
voir_aussi: [LOG, QUEUE, STATUS]
docs:
  - titre: "Documentation Git – Branche"
    url: https://git-scm.com/docs/git-branch
defis:
  - affirmation: "Une branche Git est un pointeur vers un commit."
    reponse: vrai
    explication: "Dans Git, c'est un simple pointeur vers un commit."
    phrase: "Un pointeur léger vers un commit."
  - affirmation: "Créer une branche copie tous les fichiers du projet."
    reponse: faux
    explication: "Une branche gardée des semaines se fusionne dans la douleur."
    phrase: "Créer une branche ne copie pas les fichiers : c'est un pointeur."
---

## Définition

Une **branche** est une ligne de travail parallèle. Dans Git, c'est un simple pointeur vers un commit.

## Analogie

Un brouillon à part du document officiel.

## En pratique

```bash
git switch -c feat/panier   # crée et bascule
```

## Pièges courants

- Créer une branche ne copie pas les fichiers : c'est un pointeur.
- Une branche gardée des semaines se fusionne dans la douleur.

## À retenir

- Un pointeur léger vers un commit.
- Courte, elle se fusionne facilement.
