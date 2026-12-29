---
mot: MUTATION
titre: Mutation GraphQL
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Mutation GraphQL
  url: https://graphql.org/learn/mutations/
defis:
- affirmation: Les champs racine d'une mutation s'exécutent l'un après l'autre.
  reponse: vrai
  explication: Une mutation peut renvoyer les données qu'elle vient de modifier.
  phrase: Une mutation peut renvoyer les données qu'elle vient de modifier.
- affirmation: Une query GraphQL est faite pour modifier des données.
  reponse: faux
  explication: Toute écriture doit passer par une mutation.
  phrase: 'Modifier des données dans une query : toute écriture doit passer par une mutation.'
---

## Définition

Une mutation est **l'opération GraphQL qui modifie des données**. La séparer des lectures rend les effets de bord visibles et fait exécuter les écritures dans l'ordre.

## Analogie

À la bibliothèque, consulter le catalogue ne change rien, alors que rendre un livre met à jour le registre.

## En pratique

```text
mutation {
  addUser(name: "Ana") {  # écrit puis renvoie l'objet créé
    id
    name
  }
}
```

## Pièges courants

- Modifier des données dans une query : toute écriture doit passer par une mutation.
- Refaire une lecture après chaque écriture : la mutation peut renvoyer directement les champs modifiés.

## À retenir

- Une mutation peut renvoyer les données qu'elle vient de modifier.
- La réponse ne contient que les champs demandés.
