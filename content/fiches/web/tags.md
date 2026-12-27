---
mot: TAGS
titre: "Tags"
niveau: 2
voir_aussi: [GUIDE, PATHS]
docs:
  - titre: "Spécification OpenAPI"
    url: https://spec.openapis.org/oas/latest.html
defis:
  - affirmation: "Un tag OpenAPI ne filtre pas l'accès aux routes qu'il regroupe."
    reponse: vrai
    explication: "Un tag ne sert qu'à regrouper l'affichage de la documentation ; il ne protège rien."
    phrase: "Un tag OpenAPI ne filtre pas l'accès : ce n'est qu'un regroupement dans la doc."
  - affirmation: "Changer un tag modifie le comportement des routes concernées."
    reponse: faux
    explication: "Le tag ne touche ni au code ni aux routes ; il change seulement le classement de la documentation."
    phrase: "Changer un tag ne modifie pas les routes ni le code de l'API."
---

## Définition

Dans **OpenAPI**, les **tags** regroupent les opérations d'une API sous des rubriques, pour organiser la documentation.

## Analogie

Les rayons d'une librairie : les livres ne changent pas, seule leur place dans le classement change.

## En pratique

```yaml
paths:
  /produits:
    get:
      tags: [catalogue]
      summary: Lister les produits
```

## Pièges courants

- Un tag OpenAPI ne filtre pas l'accès : ce n'est qu'un regroupement dans la doc.
- Changer un tag ne modifie pas les routes ni le code de l'API.

## À retenir

- Tag = étiquette de regroupement dans la documentation.
- Un tag n'a aucun effet sur la sécurité.
