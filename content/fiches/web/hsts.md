---
mot: HSTS
titre: "Strict-Transport-Security (HSTS)"
niveau: 2
voir_aussi: [CSP, COOKIE]
docs:
  - titre: "MDN – Glossaire : HSTS"
    url: https://developer.mozilla.org/en-US/docs/Glossary/HSTS
defis:
  - affirmation: "Le navigateur n'applique la règle qu'après avoir reçu l'en-tête en HTTPS."
    reponse: vrai
    explication: "Sans un premier échange chiffré, l'en-tête n'est jamais reçu."
    phrase: "Le navigateur n'applique la règle qu'après avoir reçu l'en-tête en HTTPS."
  - affirmation: "L'en-tête HSTS est pris en compte même reçu en HTTP clair."
    reponse: faux
    explication: "Sans TLS, le navigateur ignore l'en-tête."
    phrase: "Envoyer l'en-tête en HTTP simple : le navigateur l'ignore, il faut d'abord une connexion chiffrée."
---

## Définition

**HSTS** est une politique qui dit au navigateur de n'utiliser que HTTPS pour un site donné, pendant une durée fixée par l'en-tête `Strict-Transport-Security`. Le navigateur passe lui-même en HTTPS avant d'envoyer la requête.

## Analogie

Un panneau « sens interdit » mémorisé : le navigateur ne prend plus jamais la mauvaise voie pour ce site, jusqu'à expiration.

## En pratique

```http
HTTP/1.1 200 OK
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

## Pièges courants

- Envoyer l'en-tête en HTTP simple : le navigateur l'ignore, il faut d'abord une connexion chiffrée.
- Le premier accès en HTTP reste vulnérable tant que le site n'est pas dans la liste préchargée.

## À retenir

- HSTS force HTTPS côté navigateur, avant même d'envoyer la requête.
- Le navigateur n'applique la règle qu'après avoir reçu l'en-tête en HTTPS.
