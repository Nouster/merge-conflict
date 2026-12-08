---
mot: GRAPHQL
titre: GraphQL
niveau: 3
voir_aussi: [REST, ENDPOINT, CACHE]
docs:
  - titre: GraphQL – Introduction (en français)
    url: https://graphql.org/learn/
defis:
  - affirmation: "En GraphQL, une réponse 200 garantit qu'il n'y a pas d'erreur."
    reponse: faux
    explication: "Les erreurs arrivent souvent dans un champ errors, avec un 200."
    phrase: "Croire qu'un `200` veut dire succès : les erreurs arrivent souvent dans un champ `errors`, avec un `200`."
  - affirmation: "Avec GraphQL, le client choisit les champs qu'il reçoit."
    reponse: vrai
    explication: "Ni trop, ni trop peu."
    phrase: "Un endpoint, le client choisit ses champs."
---

## Définition

**GraphQL** est un langage de requêtes pour API : un **seul endpoint** (`POST /graphql`), et le client décrit **exactement les champs** qu'il veut, même répartis sur plusieurs objets liés. Il évite de recevoir des champs inutiles, ou de devoir enchaîner plusieurs appels REST.

## Analogie

Le buffet à composer : tu remplis ton assiette avec ce que tu veux, au lieu de prendre un menu fixe.

## En pratique

```http
POST /graphql HTTP/1.1
Host: api.exemple.fr
Content-Type: application/json

{"query": "{ client(id: 7) { nom commandes { total } } }"}

HTTP/1.1 200 OK
Content-Type: application/json

{"data": {"client": {"nom": "Ada", "commandes": [{"total": 42}]}}}
```

## Pièges courants

- Croire qu'un `200` veut dire succès : les erreurs arrivent souvent dans un champ `errors`, avec un `200`.
- Accepter des requêtes trop profondes : une seule peut charger toute la base.
- Perdre le cache HTTP : tout passe par un seul POST.

## À retenir

- Un endpoint, le client choisit ses champs.
- Les erreurs sont dans `errors`, même avec un `200`.
- Limiter la profondeur des requêtes.
