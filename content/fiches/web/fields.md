---
mot: FIELDS
titre: "Champs de ressource"
niveau: 2
voir_aussi: [EXPAND, ODATA]
docs:
  - titre: "MDN – Glossaire : JSON"
    url: https://developer.mozilla.org/en-US/docs/Glossary/JSON
defis:
  - affirmation: "Un champ absent de la réponse n'est pas forcément supprimé côté serveur."
    reponse: vrai
    explication: "Le filtrage ne touche qu'à la réponse, la ressource elle-même reste intacte."
    phrase: "Oublier qu'un champ absent de la réponse n'est pas forcément supprimé côté serveur."
  - affirmation: "Le paramètre de champs modifie les données stockées sur le serveur."
    reponse: faux
    explication: "Il filtre seulement ce qui est renvoyé ; l'enregistrement reste identique."
    phrase: "Croire qu'un paramètre de champs modifie la ressource : il ne fait que filtrer la réponse."
---

## Définition

Les **champs** sont les propriétés nommées d'une ressource, par exemple `id` ou `nom`. Un paramètre qui ne renvoie que certains champs produit une **réponse partielle**.

## Analogie

Un formulaire dont on ne lit que les cases utiles : on reçoit les informations demandées, rien de plus.

## En pratique

```http
GET /users/42?fields=id,nom HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Croire qu'un paramètre de champs modifie la ressource : il ne fait que filtrer la réponse.
- Oublier qu'un champ absent de la réponse n'est pas forcément supprimé côté serveur.

## À retenir

- Un champ est une propriété nommée d'une ressource.
- Le filtrage de champs réduit la réponse, pas les données.
