---
mot: "GIST"
titre: "Gist"
niveau: 1
voir_aussi: ["SNIPPET", "GITHUB"]
docs:
  - titre: "Documentation GitHub – Gist"
    url: https://docs.github.com/en/get-started/writing-on-github/editing-and-sharing-content-with-gists/creating-gists
defis:
  - affirmation: "Un gist secret est invisible même avec le lien."
    reponse: faux
    explication: "Toute personne qui a le lien peut le lire."
    phrase: "Mettre un secret dans un gist « secret » en le croyant privé."
  - affirmation: "On peut cloner un gist."
    reponse: vrai
    explication: "Un gist secret n'est pas privé : le lien suffit."
    phrase: "Un gist secret n'est pas privé : le lien suffit."
---

## Définition

Un **gist** est un **extrait de code partagé** par un lien sur GitHub. C'est lui-même un petit dépôt Git.

## Analogie

Un post-it que l'on passe à un collègue, avec son historique.

## En pratique

```bash
gh gist create script.sh
gh gist list
```

## Pièges courants

- Mettre un secret dans un gist « secret » en le croyant privé.
- Utiliser un gist pour un projet qui grandit.

## À retenir

- Un gist secret n'est pas privé : le lien suffit.
- Un gist est un dépôt Git.
