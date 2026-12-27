---
mot: QUOTA
titre: Quota d'appels
niveau: 2
voir_aussi: [SLA, SUPPORT]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429
defis:
  - reponse: vrai
    affirmation: "Un quota limite le nombre d'appels sur une période."
    explication: "Il se mesure par clé ou par client."
    phrase: "Un quota limite le nombre d'appels sur une période."
  - reponse: faux
    affirmation: "Un quota limite la taille des réponses renvoyées par l'API."
    explication: "Un quota s'applique souvent par clé d'accès, et non à l'API entière."
    phrase: "Un quota s'applique souvent par clé d'accès, et non à l'API entière."
---

## Définition

Un **quota** est le nombre maximal d'appels autorisés à une API sur une période donnée, souvent rattaché à une clé d'accès. Au-delà, le serveur répond par une erreur 429.

## Analogie

C'est le forfait mobile : une fois les Go épuisés, la connexion ralentit ou se coupe jusqu'au renouvellement.

## En pratique

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 60
```

## Pièges courants

- Un quota s'applique souvent par clé d'accès, et non à l'API entière.
- L'en-tête Retry-After indique au client quand il peut revenir.

## À retenir

- Un quota limite le nombre d'appels sur une période.
- Au-delà du quota, l'API répond souvent par une erreur 429.
