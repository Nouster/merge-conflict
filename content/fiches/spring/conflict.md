---
mot: CONFLICT
titre: "409 Conflict"
niveau: 2
voir_aussi: ["UPLOAD", "THEN"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "409 signale un état incompatible avec la requête."
    reponse: vrai
    explication: "La requête est correcte, mais elle contredit l'état."
    phrase: "Requête valide, état incompatible"
  - affirmation: "409 signale une requête mal formée."
    reponse: faux
    explication: "C'est plutôt le statut 400."
    phrase: "409 signifie que la requête est mal formée."
---

## Définition

Le statut **409 Conflict** signale que la requête est valide mais contredit l'état actuel de la ressource.

## Analogie

Comme vouloir réserver une place déjà prise : la demande est correcte, mais le siège est occupé.

## En pratique

```http
HTTP/1.1 409 Conflict
Content-Type: application/json
```

## Pièges courants

- 409 signifie que la requête est mal formée.
- 409 veut dire que le serveur est en panne.

## À retenir

- Requête valide, état incompatible
- Différent de 400 Bad Request
