---
mot: GATEWAY
titre: API gateway
niveau: 3
voir_aussi: [REVERSEPROXY, RATELIMIT, TIMEOUT]
docs:
  - titre: Microsoft – Modèle API Gateway
    url: https://learn.microsoft.com/fr-fr/azure/architecture/microservices/design/gateway
defis:
  - affirmation: "La logique métier a sa place dans l'API gateway."
    reponse: faux
    explication: "Elle deviendrait un monolithe que toutes les équipes doivent modifier."
    phrase: "Y mettre de la logique métier : elle devient un monolithe que toutes les équipes doivent modifier."
  - affirmation: "Un 502 Bad Gateway signale une réponse invalide du service derrière."
    reponse: vrai
    explication: "L'intermédiaire a bien reçu quelque chose, mais d'inutilisable."
    phrase: "502 : réponse invalide du service derrière."
---

## Définition

Une **API gateway** (passerelle d'API) est le **point d'entrée unique** devant plusieurs services : elle route chaque appel vers le bon service et applique au même endroit les règles communes (vérification du jeton, limites de débit, journaux). C'est un **reverse proxy spécialisé pour les API**.

## Analogie

L'accueil d'un hôpital : on vérifie ta carte, puis on t'oriente vers le bon service.

## En pratique

```http
GET /commandes/42 HTTP/1.1
Host: api.exemple.fr
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.e30.c2lnbmF0dXJl

HTTP/1.1 502 Bad Gateway
Content-Type: application/json

{"erreur": "Réponse invalide du service commandes"}
```

## Pièges courants

- Y mettre de la logique métier : elle devient un monolithe que toutes les équipes doivent modifier.
- En faire un point unique de panne : il faut au moins deux instances.

## À retenir

- Un point d'entrée, plusieurs services derrière.
- Les règles communes au même endroit : jeton, quotas, journaux.
- 502 : réponse invalide du service derrière.
