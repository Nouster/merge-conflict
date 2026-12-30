---
mot: IDEMPOTENT
titre: Idempotent
niveau: 1
voir_aussi: []
docs:
- titre: developer.mozilla.org
  url: https://developer.mozilla.org/en-US/docs/Glossary/Idempotent
defis:
- affirmation: Même effet si répétée.
  reponse: vrai
  explication: Une requête idempotente a le même effet envoyée une ou plusieurs fois..
  phrase: Même effet si répétée.
- affirmation: 'Bonne idée : la confondre avec une requête sûre.'
  reponse: faux
  explication: DELETE modifie bien le serveur.
  phrase: 'La confondre avec une requête sûre : DELETE modifie bien le serveur.'
---

## Définition

Une requête **idempotente** a le même effet envoyée une ou plusieurs fois.

## Analogie

Appuyer deux fois sur le bouton d'appel d'ascenseur.

## En pratique

```http
PUT /users/42 HTTP/1.1

{"nom":"Ana"}
```

## Pièges courants

- La confondre avec une requête sûre : DELETE modifie bien le serveur.
- Rejouer un POST sans précaution : on crée deux commandes.

## À retenir

- Même effet si répétée.
- `PUT` et `DELETE` le sont.
