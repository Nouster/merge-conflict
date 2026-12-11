---
mot: CREE
titre: 201 Created
niveau: 1
voir_aussi: [STATUT, POST, REPONSE]
docs:
  - titre: MDN – 201 Created
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/201
defis:
  - affirmation: "Après un ajout réussi, on répond toujours 200."
    reponse: faux
    explication: "201 dit précisément qu'une ressource est née."
    phrase: "201 dit précisément qu'une ressource vient d'être créée."
  - affirmation: "Un 201 vient souvent avec l'en-tête `Location`."
    reponse: vrai
    explication: "Il donne l'adresse du nouvel élément."
    phrase: "Un 201 vient souvent avec l'en-tête `Location`."
---

## Définition

Le code **201 Created** dit qu'une **nouvelle ressource** vient d'être créée, souvent après un `POST`. L'en-tête `Location` donne son adresse.

## Analogie

Le reçu d'une inscription, avec votre numéro d'adhérent.

## En pratique

```http
POST /livres HTTP/1.1
Content-Type: application/json

{"titre": "Dune"}

HTTP/1.1 201 Created
Location: /livres/42
```

## Pièges courants

- Répondre 201 alors que rien n'a été créé.
- Oublier `Location` : le client ne sait pas où trouver l'élément.

## À retenir

- 201 dit précisément qu'une ressource vient d'être créée.
- Un 201 vient souvent avec l'en-tête `Location`.
