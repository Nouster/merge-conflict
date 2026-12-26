---
mot: APIKEY
titre: "Clé d'API"
niveau: 2
voir_aussi: [COOKIE, HSTS]
docs:
  - titre: "MDN – Glossaire : API"
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - affirmation: "Une clé d'API identifie l'application appelante."
    reponse: vrai
    explication: "La clé désigne une application, pas une personne."
    phrase: "Une clé d'API identifie l'application appelante."
  - affirmation: "Une clé d'API prouve l'identité d'un utilisateur précis."
    reponse: faux
    explication: "Une clé identifie une application, pas une personne."
    phrase: "Une clé d'API identifie une application, pas un utilisateur : elle ne remplace pas une connexion."
---

## Définition

Une **clé d'API** est une chaîne secrète longue, envoyée à chaque requête vers une API pour identifier l'application appelante. Elle ne prouve pas l'identité d'un utilisateur.

## Analogie

Le badge d'un prestataire : il ouvre les portes de l'entreprise, mais ne dit rien de la personne qui le porte.

## En pratique

```http
GET /v1/meteo?ville=Lyon HTTP/1.1
Host: api.exemple.fr
X-API-Key: 7f3a9c2e
```

## Pièges courants

- Mettre la clé dans l'URL la fait apparaître dans les journaux du serveur et l'historique du navigateur.
- Une clé d'API identifie une application, pas un utilisateur : elle ne remplace pas une connexion.

## À retenir

- La clé se place de préférence dans un en-tête, pas dans l'URL.
- Une clé d'API identifie l'application appelante.
