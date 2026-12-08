---
mot: REFRESH
titre: Refresh token
niveau: 3
voir_aussi: [JWT, OAUTH, ROTATION]
docs:
  - titre: oauth.net – Refresh Tokens
    url: https://oauth.net/2/refresh-tokens/
defis:
  - affirmation: "Un refresh token peut être envoyé à chaque appel d'API, comme le jeton d'accès."
    reponse: faux
    explication: "Il ne part que vers le serveur d'autorisation, pour obtenir un nouveau jeton."
    phrase: "L'envoyer à chaque appel d'API : il ne part que vers le serveur d'autorisation."
  - affirmation: "Si un refresh token déjà utilisé revient, c'est le signe d'un vol."
    reponse: vrai
    explication: "Avec la rotation, chaque usage l'invalide."
    phrase: "Rotation : chaque usage l'invalide ; un ancien qui revient signale un vol."
---

## Définition

Un **refresh token** est un jeton à **longue durée** qui sert uniquement à obtenir un **nouveau jeton d'accès** quand l'ancien expire, sans redemander le mot de passe. Le jeton d'accès peut ainsi rester court (quelques minutes).

## Analogie

Le ticket de rechargement d'une carte de cantine : il ne paie pas les repas, il recharge la carte qui les paie.

## En pratique

```http
POST /token HTTP/1.1
Host: identite.exemple.fr
Content-Type: application/x-www-form-urlencoded

grant_type=refresh_token&refresh_token=tGzv3JOkF0XG5Qx2TlKWIA&client_id=agenda-app
```

## Pièges courants

- L'envoyer à chaque appel d'API : il ne part que vers le serveur d'autorisation.
- Le stocker dans le `localStorage` : un script injecté peut le lire.

## À retenir

- Sert seulement à obtenir un nouveau jeton d'accès.
- Jeton d'accès court, refresh token plus long.
- Rotation : chaque usage l'invalide ; un ancien qui revient signale un vol.
