---
mot: "EXAMPLE"
titre: "Exemple d'API"
niveau: 2
voir_aussi: [PATTERN, ASSERT]
docs:
  - titre: Documentation officielle
    url: https://spec.openapis.org/oas/latest.html
defis:
  - reponse: vrai
    affirmation: "Les exemples déclarés peuvent servir à la documentation et à certains outils de test."
    explication: "Un exemple est une illustration destinée aux lecteurs et aux outils."
    phrase: "Les exemples déclarés peuvent servir à la documentation et à certains outils de test."
  - reponse: faux
    affirmation: "Un exemple OpenAPI est vérifié automatiquement par le serveur à chaque requête."
    explication: "Un exemple est une illustration, pas une règle appliquée à chaque requête."
    phrase: "Ne pas confondre exemple et contrainte : un exemple n'ajoute aucune règle de validation."
---

## Définition

Dans OpenAPI, un **exemple** est une valeur d'illustration attachée à un champ, à un paramètre ou à un schéma. Il sert à la documentation et aux outils, sans modifier la règle de validation.

## Analogie

C'est la photo du plat sur un menu : elle montre à quoi s'attendre, sans définir la recette.

## En pratique

```yaml
parameters:
  - name: limit
    in: query
    schema:
      type: integer
    example: 20
```

## Pièges courants

- Ne pas confondre exemple et contrainte : un exemple n'ajoute aucune règle de validation.
- Un exemple incohérent avec le schéma induit en erreur les personnes qui lisent la documentation.

## À retenir

- Un exemple illustre une valeur, il ne contraint pas la validation.
- Les exemples déclarés peuvent servir à la documentation et à certains outils de test.
