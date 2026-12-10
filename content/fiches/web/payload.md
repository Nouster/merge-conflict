---
mot: PAYLOAD
titre: Payload
niveau: 1
voir_aussi: [CORPS, JSON, REQUETE]
docs:
  - titre: MDN – Corps d'un message HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Messages
defis:
  - affirmation: "Le payload comprend les en-têtes de la requête."
    reponse: faux
    explication: "Il ne contient que les données utiles."
    phrase: "Le payload ne contient que les données utiles, sans les en-têtes."
  - affirmation: "Une requête GET n'a en général pas de payload."
    reponse: vrai
    explication: "Les paramètres sont dans l'adresse."
    phrase: "Une requête GET n'a en général pas de payload."
---

## Définition

Le **payload** (charge utile) désigne les **données utiles** d'un message, sans l'enveloppe : pas la ligne de requête, pas les en-têtes. Dans une API web, c'est souvent le JSON placé dans le corps d'un POST ou d'un PUT.

## Analogie

Le contenu d'un colis, par opposition au carton et à l'étiquette.

## En pratique

```http
POST /livres HTTP/1.1
Content-Type: application/json

{"titre": "Dune", "pages": 412}
```

## Pièges courants

- Mettre des données sensibles dans l'adresse au lieu du payload.
- Envoyer un payload JSON sans l'en-tête `Content-Type: application/json`.

## À retenir

- Le payload ne contient que les données utiles, sans les en-têtes.
- Une requête GET n'a en général pas de payload.
