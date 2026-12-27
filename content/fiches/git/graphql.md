---
mot: "GRAPHQL"
titre: "API GraphQL"
niveau: 2
voir_aussi: [REST, PAYLOAD]
docs:
  - titre: "Documentation GitHub – API GraphQL"
    url: https://docs.github.com/en/graphql/overview/about-the-graphql-api
defis:
  - affirmation: "GraphQL renvoie toujours tous les champs."
    reponse: faux
    explication: "Seulement ceux demandés."
    phrase: "Demander des listes sans pagination."
  - affirmation: "GitHub et GitLab en proposent une."
    reponse: vrai
    explication: "On demande les champs voulus."
    phrase: "On demande les champs voulus."
---

## Définition

**GraphQL** est un langage de requête où l'on **choisit les champs** voulus.

## Analogie

Commander à la carte plutôt qu'au menu.

## En pratique

```bash
gh api graphql -f query="{ viewer { login } }"
```

## Pièges courants

- Demander des listes sans pagination.
- Ignorer les erreurs renvoyées dans la réponse.

## À retenir

- On demande les champs voulus.
- Une seule adresse reçoit les requêtes.
