---
mot: INTERDIT
titre: 403 Forbidden
niveau: 1
voir_aussi: [STATUT, SESSION, REPONSE]
docs:
  - titre: MDN – 403 Forbidden
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/403
defis:
  - affirmation: "401 et 403 veulent dire la même chose."
    reponse: faux
    explication: "401 : qui êtes-vous ? 403 : vous n'avez pas le droit."
    phrase: "401 : qui êtes-vous ? 403 : vous n'avez pas le droit."
  - affirmation: "Se reconnecter ne change rien à un 403."
    reponse: vrai
    explication: "Le serveur sait déjà qui vous êtes."
    phrase: "Se reconnecter ne change rien à un 403."
---

## Définition

Le code **403 Forbidden** dit que le serveur **sait qui vous êtes** mais que vous **n'avez pas le droit** d'accéder à cette ressource. Le **401**, lui, demande d'abord de s'identifier.

## Analogie

Le badge qui ouvre l'entrée mais pas la salle des serveurs.

## En pratique

```http
DELETE /utilisateurs/7 HTTP/1.1
Authorization: Bearer eyJhbGciOi

HTTP/1.1 403 Forbidden
```

## Pièges courants

- Répondre 403 à quelqu'un qui n'est pas connecté : c'est un 401.
- Détailler dans le message pourquoi l'accès est refusé : ça aide un attaquant.

## À retenir

- 401 : qui êtes-vous ? 403 : vous n'avez pas le droit.
- Se reconnecter ne change rien à un 403.
