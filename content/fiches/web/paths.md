---
mot: PATHS
titre: "Paths"
niveau: 2
voir_aussi: [TAGS, GUIDE]
docs:
  - titre: "Spécification OpenAPI"
    url: https://spec.openapis.org/oas/latest.html
defis:
  - affirmation: "Une route absente de la section racine d'OpenAPI n'est plus accessible."
    reponse: faux
    explication: "La section ne fait que documenter : la route répond toujours, elle n'apparaît simplement pas."
    phrase: "Une route absente de cette section reste accessible mais n'apparaît pas dans la doc."
  - affirmation: "Chaque clé de cette section doit commencer par une barre oblique."
    reponse: vrai
    explication: "La spécification OpenAPI 3 impose que chaque clé commence par « / »."
    phrase: "Une clé sans slash initial est invalide selon la spécification OpenAPI 3."
---

## Définition

Dans un document **OpenAPI**, la section racine liste chaque route (par exemple « /produits/{id} ») avec les opérations HTTP qu'elle accepte.

## Analogie

Le sommaire d'un guide d'utilisation : chaque rubrique renvoie à une action précise.

## En pratique

```yaml
paths:
  /produits/{id}:
    get:
      summary: Lire un produit
```

## Pièges courants

- Une route absente de cette section reste accessible mais n'apparaît pas dans la doc.
- Une clé sans slash initial est invalide selon la spécification OpenAPI 3.

## À retenir

- Section racine = carte des routes de l'API.
- Elle sert à la documentation et aux outils qui la lisent.
