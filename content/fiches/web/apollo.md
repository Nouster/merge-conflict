---
mot: APOLLO
titre: Apollo
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Apollo
  url: https://www.apollographql.com/docs/
defis:
- affirmation: Le cache du client peut répondre sans nouvel appel réseau.
  reponse: vrai
  explication: GraphQL peut s'utiliser sans Apollo.
  phrase: GraphQL peut s'utiliser sans Apollo.
- affirmation: Apollo est la spécification officielle du langage GraphQL.
  reponse: faux
  explication: GraphQL est la spécification et Apollo une de ses implémentations.
  phrase: 'Confondre Apollo et GraphQL : GraphQL est la spécification et Apollo une de ses implémentations.'
---

## Définition

Apollo est **une famille d'outils pour GraphQL**, avec un client et un serveur. Le client gère les requêtes et un cache, ce qui évite de redemander les mêmes données.

## Analogie

Un assistant qui va chercher les dossiers et garde une copie de ceux déjà rapportés.

## En pratique

```javascript
import { ApolloClient, InMemoryCache, gql } from '@apollo/client';
const client = new ApolloClient({
  uri: '/graphql',
  cache: new InMemoryCache(), // les résultats sont gardés ici
});
await client.query({ query: gql`{ users { id name } }` });
```

## Pièges courants

- Confondre Apollo et GraphQL : GraphQL est la spécification et Apollo une de ses implémentations.
- Oublier les id dans les requêtes : sans eux le cache ne peut pas bien fusionner les objets.

## À retenir

- GraphQL peut s'utiliser sans Apollo.
- Le cache repère les objets par leur type et leur id.
