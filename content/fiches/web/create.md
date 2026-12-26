---
mot: CREATE
titre: Opération de création
niveau: 2
voir_aussi: [BULK, ACTION]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/POST
defis:
  - reponse: vrai
    affirmation: "CRUD désigne les quatre opérations Create, Read, Update, Delete."
    explication: "Create est l'une des quatre opérations de base."
    phrase: "CRUD désigne les quatre opérations Create, Read, Update, Delete."
  - reponse: faux
    affirmation: "Create est toujours une requête GET."
    explication: "En HTTP, une création passe souvent par POST."
    phrase: "Un POST n'est pas toujours une création : il peut aussi lancer un traitement."
---

## Définition

L'opération **create** ajoute une ressource à une collection. En HTTP, elle passe le plus souvent par POST sur la collection, et le serveur attribue l'identifiant.

## Analogie

C'est l'inscription d'un nouvel élève : le secrétariat lui attribue un numéro.

## En pratique

```http
POST /produits HTTP/1.1
Host: api.exemple.com
Content-Type: application/json
```

## Pièges courants

- Un POST n'est pas toujours une création : il peut aussi lancer un traitement.
- PUT peut aussi créer une ressource si le client fixe l'identifiant.

## À retenir

- CRUD désigne les quatre opérations Create, Read, Update, Delete.
- En HTTP, une création passe souvent par POST.
