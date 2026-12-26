---
mot: "IMAGE"
titre: "Image de conteneur"
niveau: 1
voir_aussi: ["CONTAINER"]
docs:
  - titre: "Documentation GitHub – Image de conteneur"
    url: https://docs.github.com/en/actions/get-started/understand-github-actions
defis:
  - affirmation: "Une image est un conteneur en marche."
    reponse: faux
    explication: "C'est le modèle."
    phrase: "Croire que modifier un conteneur change l'image."
  - affirmation: "Un tag comme `:22.04` désigne une version."
    reponse: vrai
    explication: "Une image est un modèle."
    phrase: "Une image est un modèle."
---

## Définition

Une **image** est un **modèle figé** à partir duquel on lance un conteneur.

## Analogie

Un moule pour fabriquer des copies identiques.

## En pratique

```bash
docker pull ubuntu:latest
docker run --rm ubuntu:latest
```

## Pièges courants

- Croire que modifier un conteneur change l'image.
- Mettre un secret dans une image.

## À retenir

- Une image est un modèle.
- Un conteneur en est une instance.
