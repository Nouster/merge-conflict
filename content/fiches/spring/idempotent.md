---
mot: IDEMPOTENT
titre: Idempotent
niveau: 2
voir_aussi: [STATUT, ENDPOINT, MAPPING]
docs:
  - titre: MDN – Idempotent
    url: https://developer.mozilla.org/en-US/docs/Glossary/Idempotent
defis:
  - affirmation: "`POST` est idempotent : le répéter donne toujours le même état."
    reponse: faux
    explication: "`POST` crée à chaque appel : il n'est pas idempotent."
    phrase: "Utiliser `POST` pour une opération qu'on peut rejouer : un double clic crée deux ressources."
  - affirmation: "`PUT` et `DELETE` sont idempotents : les répéter ne change plus l'état après le premier appel."
    reponse: vrai
    explication: "C'est leur définition."
    phrase: "Répéter ne change plus l'état."
---

## Définition

Un appel est **idempotent** quand **le répéter ne change rien de plus** que le faire une fois. `GET`, `PUT` et `DELETE` le sont ; `POST` ne l'est pas.

## Analogie

Appuyer sur le bouton d'appel d'un ascenseur : appuyer dix fois ne l'appelle pas dix fois.

## En pratique

```http
PUT /chats/3 HTTP/1.1
Content-Type: application/json

{"nom": "Felix"}
```

## Pièges courants

- Utiliser `POST` pour une opération qu'on peut rejouer : un double clic crée deux ressources.
- Croire que la réponse est identique à chaque fois : seul l'état du serveur compte.

## À retenir

- Répéter ne change plus l'état.
- `POST` n'est pas idempotent.
