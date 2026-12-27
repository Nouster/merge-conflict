---
mot: PATCH
titre: "PATCH"
niveau: 1
voir_aussi: ["GET", "INSERT"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "PATCH ne modifie qu'une partie de la ressource."
    reponse: vrai
    explication: "Il n'envoie que les champs à changer."
    phrase: "PATCH modifie une partie"
  - affirmation: "PATCH remplace entièrement la ressource côté serveur."
    reponse: faux
    explication: "Le remplacement complet est le rôle de PUT."
    phrase: "PATCH remplace toute la ressource"
---

## Définition

Verbe HTTP qui **modifie partiellement** une ressource, en n'envoyant que les champs à changer.

## Analogie

Comme corriger une seule ligne d'un formulaire, sans le réécrire entier.

## En pratique

```bash
curl -X PATCH http://localhost:8080/chats/3 -d '{"nom":"Tom"}' # un seul champ
```

## Pièges courants

- PATCH remplace toute la ressource
- PATCH est identique à GET

## À retenir

- PATCH modifie une partie
- PUT remplace tout
