---
mot: CREATED
titre: Créé (201)
niveau: 1
voir_aussi: [LOCATION, UPGRADE]
docs:
  - titre: MDN – 201 Created
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/201
defis:
  - affirmation: "Le statut 201 suit typiquement un POST qui a créé une ressource."
    reponse: vrai
    explication: "Le serveur annonce que la nouvelle ressource existe désormais."
    phrase: "Il suit typiquement un POST réussi."
  - affirmation: "Un 201 signifie que la ressource a été supprimée."
    reponse: faux
    explication: "Un 201 annonce une création ; la suppression relève plutôt du 204 ou du 410."
    phrase: "Renvoyer 200 pour une création : le 201 dit précisément que quelque chose de neuf existe."
---

## Définition

Le statut **201 Created** signale qu'une requête a créé une nouvelle ressource sur le serveur. Il est typiquement renvoyé après un POST, et la nouvelle ressource est désignée par l'en-tête Location.

## Analogie

Le guichet qui remet un badge tout neuf : la personne existe désormais.

## En pratique

```http
POST /articles HTTP/1.1
Host: exemple.fr

HTTP/1.1 201 Created
Location: /articles/42
```

## Pièges courants

- Renvoyer 200 pour une création : le 201 dit précisément que quelque chose de neuf existe.
- Oublier Location : le client ne sait pas où trouver la ressource créée.

## À retenir

- 201 signifie qu'une ressource vient d'être créée.
- Il suit typiquement un POST réussi.
