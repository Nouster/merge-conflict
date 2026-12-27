---
mot: STATE
titre: "state (OAuth)"
niveau: 3
voir_aussi: [OAUTH, CSRF, NONCE, REDIRECT]
docs:
  - titre: "RFC 6749 – OAuth 2.0"
    url: https://www.rfc-editor.org/rfc/rfc6749
defis:
  - affirmation: "Le paramètre `state` peut être une valeur fixe."
    reponse: faux
    explication: "Il serait devinable."
    phrase: "state doit être aléatoire et propre à la session."
  - affirmation: "Le `state` renvoyé doit être comparé à celui envoyé."
    reponse: vrai
    explication: "Cela protège le retour contre le CSRF."
    phrase: "On vérifie state au retour."
---

## Définition

Le paramètre **state** d'OAuth est une **valeur aléatoire envoyée avec la demande d'autorisation** et **renvoyée telle quelle** au retour. L'application vérifie qu'elle correspond à la session : un retour forgé est refusé.

## Analogie

Le ticket de vestiaire : on ne vous rend un manteau que si le numéro correspond au vôtre.

## En pratique

```http
GET /authorize?response_type=code&client_id=appli&state=Xk9fQ2pL HTTP/1.1
Host: auth.exemple.fr
```

## Pièges courants

- Envoyer `state` sans le vérifier au retour.
- Utiliser un compteur prévisible.

## À retenir

- state doit être aléatoire et propre à la session.
- On vérifie state au retour.
- Aléatoire, lié à la session.
