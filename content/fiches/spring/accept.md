---
mot: ACCEPT
titre: "En-tête Accept"
niveau: 2
voir_aussi: ["MERGE", "CONFLICT"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Content-Type décrit le format du corps envoyé."
    reponse: vrai
    explication: "Accept, lui, parle du format de réponse souhaité."
    phrase: "Ce que le client veut recevoir"
  - affirmation: "Accept décrit le format du corps envoyé par le client."
    reponse: faux
    explication: "C'est Content-Type qui le décrit."
    phrase: "Accept décrit le corps envoyé par le client."
---

## Définition

L'en-tête **Accept** indique les formats de réponse que le client sait lire, comme JSON ou XML.

## Analogie

Comme un client qui précise au serveur : « je préfère la version en français ».

## En pratique

```http
GET /clients/1 HTTP/1.1
Accept: application/json
```

## Pièges courants

- Accept décrit le corps envoyé par le client.
- Accept ne concerne jamais JSON.

## À retenir

- Ce que le client veut recevoir
- Content-Type décrit le corps envoyé
