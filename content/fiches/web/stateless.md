---
mot: STATELESS
titre: Stateless (sans état)
niveau: 2
voir_aussi: [REST, SESSION, COOKIE, IDEMPOTENT]
docs:
  - titre: Roy Fielding – Architectural Styles (chapitre 5, REST)
    url: https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm
defis:
  - affirmation: "Une API stateless ne peut pas utiliser de base de données."
    reponse: faux
    explication: "Les données sont stockées ; c'est l'état de la conversation qui ne l'est pas."
    phrase: "Croire que « sans état » veut dire « sans base de données » : les données sont stockées, c'est l'état de la conversation qui ne l'est pas."
  - affirmation: "Avec une API stateless, n'importe quel serveur peut répondre à une requête."
    reponse: vrai
    explication: "Chaque requête contient tout ce qu'il faut."
    phrase: "N'importe quel serveur peut répondre."
---

## Définition

Une API est **stateless** (sans état) quand le serveur **ne garde rien** d'un appel à l'autre : chaque requête contient tout ce qu'il faut pour être comprise, y compris qui la fait (un jeton). C'est une contrainte centrale de REST.

## Analogie

Un distributeur de boissons : à chaque achat, tu remets ta pièce ; il ne se souvient pas de ton achat précédent.

## En pratique

```http
GET /commandes HTTP/1.1
Host: api.exemple.fr
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.e30.c2lnbmF0dXJl
```

## Pièges courants

- Croire que « sans état » veut dire « sans base de données » : les données sont stockées, c'est l'état de la conversation qui ne l'est pas.
- Garder une session en mémoire dans une API REST : on ne peut plus ajouter des serveurs librement.

## À retenir

- Chaque requête se suffit à elle-même.
- N'importe quel serveur peut répondre.
