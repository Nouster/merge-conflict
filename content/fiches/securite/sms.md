---
mot: SMS
titre: "SMS"
niveau: 1
voir_aussi: [OTP, SMISHING, PHONE]
docs:
  - titre: ANSSI – Authentification multifacteur et mots de passe
    url: https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe
  - titre: Cybermalveillance – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Un conseiller bancaire peut légitimement vous demander le code SMS."
    reponse: faux
    explication: "C'est le scénario classique du faux conseiller."
    phrase: "Un code reçu par SMS ne se communique à personne."
  - affirmation: "Le SMS est un second facteur plus faible qu'une application dédiée."
    reponse: vrai
    explication: "Un numéro peut être détourné."
    phrase: "Une application d'authentification est plus sûre que le SMS."
---

## Définition

Le **SMS** est un court message texte envoyé sur le réseau mobile. Il sert parfois de second facteur, mais **il n'est pas le canal le plus sûr** et peut véhiculer des arnaques.

## Analogie

Une carte postale : pratique, mais pas une lettre scellée.

## En pratique

```http
POST /api/codes HTTP/1.1
Host: exemple.com
Content-Type: application/json

{"canal": "sms", "numero": "+33600000000"}
```

## Pièges courants

- Communiquer au téléphone un code reçu par SMS.
- Cliquer sur le lien d'un faux avis de colis.

## À retenir

- Un code reçu par SMS ne se communique à personne.
- Une application d'authentification est plus sûre que le SMS.
