---
mot: ACCEPTED
titre: 202 Accepted
niveau: 3
voir_aussi: [STATUT, RAPPEL, WEBHOOK]
docs:
  - titre: MDN – 202 Accepted
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/202
defis:
  - affirmation: "Un 202 garantit que le traitement réussira."
    reponse: faux
    explication: "Il dit seulement que la demande est reçue."
    phrase: "Un 202 dit que la demande est reçue, pas qu'elle réussira."
  - affirmation: "Un 202 donne souvent l'adresse où suivre le traitement."
    reponse: vrai
    explication: "Dans `Location`."
    phrase: "On donne souvent l'adresse de suivi dans `Location`."
---

## Définition

**202 Accepted** veut dire : « demande **reçue**, le travail se fera **plus tard** ». Rien ne garantit qu'il réussira. On donne souvent une adresse de suivi (dans `Location`) ou on prévient le client par webhook à la fin.

## Analogie

Le ticket du pressing : le vêtement est pris en charge, pas encore nettoyé.

## En pratique

```http
POST /exports HTTP/1.1
Content-Type: application/json

{"format": "csv"}

HTTP/1.1 202 Accepted
Location: /exports/77
```

## Pièges courants

- Répondre 200 en faisant attendre le client pendant deux minutes.
- Répondre 202 sans aucun moyen de connaître le résultat.

## À retenir

- Un 202 dit que la demande est reçue, pas qu'elle réussira.
- On donne souvent l'adresse de suivi dans `Location`.
