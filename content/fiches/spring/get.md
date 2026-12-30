---
mot: GET
titre: "GET"
niveau: 1
voir_aussi: ["PATCH", "CALL"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Une requête GET doit être sans effet de bord sur le serveur."
    reponse: vrai
    explication: "Lire ne doit pas changer l'état serveur."
    phrase: "GET lit"
  - affirmation: "GET est le verbe conseillé pour supprimer une ressource."
    reponse: faux
    explication: "La suppression relève de DELETE."
    phrase: "S'en servir pour supprimer : c'est le rôle de `DELETE`."
---

## Définition

Verbe HTTP qui **lit** une ressource. Il ne doit pas modifier l'état du serveur.

## Analogie

Comme consulter un catalogue sans rien acheter.

## En pratique

```bash
curl http://localhost:8080/chats/3 # lecture sans modification
```

## Pièges courants

- Modifier une donnée avec `GET` : il doit seulement lire.
- S'en servir pour supprimer : c'est le rôle de `DELETE`.

## À retenir

- GET lit
- Il reste sans effet de bord
