---
mot: VERB
titre: "Verbe HTTP"
niveau: 1
voir_aussi: ["POST", "PUT"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Le verbe GET est utilisé pour lire une ressource."
    reponse: vrai
    explication: "GET est le verbe de lecture de HTTP."
    phrase: "Le verbe dit l'action"
  - affirmation: "Le verbe DELETE sert à créer une nouvelle ressource."
    reponse: faux
    explication: "DELETE supprime une ressource, POST la crée."
    phrase: "Tout faire en `POST` : on perd le sens de `GET`, `PUT` et `DELETE`."
---

## Définition

Méthode qui indique l'**action** à mener sur une ressource : GET pour lire, POST pour créer, DELETE pour supprimer.

## Analogie

Comme le verbe d'une consigne : lire, écrire, jeter.

## En pratique

```bash
curl -X DELETE http://localhost:8080/chats/3 # verbe HTTP
```

## Pièges courants

- Le mettre dans l'adresse : `POST /chats`, pas `/creerChat`.
- Tout faire en `POST` : on perd le sens de `GET`, `PUT` et `DELETE`.

## À retenir

- Le verbe dit l'action
- GET lit, DELETE supprime
