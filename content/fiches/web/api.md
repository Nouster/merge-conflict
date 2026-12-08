---
mot: API
titre: API
niveau: 1
voir_aussi: [JSON, HTTP, STATUT]
docs:
  - titre: MDN – API (glossaire)
    url: https://developer.mozilla.org/fr/docs/Glossary/API
defis:
  - affirmation: "Une API est forcément accessible par le Web."
    reponse: faux
    explication: "Une bibliothèque Java expose aussi une API : ses classes et méthodes publiques."
    phrase: "Croire qu'une API est forcément web : une bibliothèque Java expose aussi une API (ses classes publiques)."
  - affirmation: "Modifier une API sans prévenir peut casser les programmes qui l'utilisent."
    reponse: vrai
    explication: "Ils dépendent de ses règles."
    phrase: "Changer une API sans prévenir : les programmes qui l'utilisent cassent."
---

## Définition

Une **API** (Application Programming Interface) est l'ensemble des **points d'entrée** qu'un programme expose pour que d'autres programmes l'utilisent, avec des règles précises. Une API web répond en général en **JSON** plutôt qu'en pages HTML.

## Analogie

Le comptoir d'un restaurant : tu commandes sur le menu, sans entrer en cuisine ni savoir comment le plat est préparé.

## En pratique

```http
GET /meteo?ville=Lyon HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 200 OK
Content-Type: application/json

{"ville": "Lyon", "temperature": 12}
```

## Pièges courants

- Croire qu'une API est forcément web : une bibliothèque Java expose aussi une API (ses classes publiques).
- Changer une API sans prévenir : les programmes qui l'utilisent cassent.

## À retenir

- Des points d'entrée et des règles pour les autres programmes.
- On s'en sert sans voir l'intérieur.
