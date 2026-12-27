---
mot: NOTFOUND
titre: Introuvable (404)
niveau: 1
voir_aussi: [MISSING, GONE]
docs:
  - titre: MDN – 404 Not Found
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/404
defis:
  - affirmation: "Un 404 signifie que la ressource est introuvable à cette adresse."
    reponse: vrai
    explication: "Le code ne dit pas si la ressource a existé avant, ni si elle reviendra."
    phrase: "404 = ressource introuvable à cette adresse."
  - affirmation: "Un 404 signale une panne du serveur."
    reponse: faux
    explication: "Une panne serveur correspond à un 5xx ; le 404 désigne une ressource introuvable."
    phrase: "Croire que 404 est une panne serveur : c'est une ressource introuvable."
---

## Définition

Le statut **404 Not Found** signifie que le serveur n'a pas trouvé la ressource demandée à cette adresse. Il ne dit ni si la ressource a existé, ni si elle reviendra.

## Analogie

Un numéro de téléphone composé qui n'existe pas dans l'annuaire.

## En pratique

```http
GET /page-inexistante HTTP/1.1

HTTP/1.1 404 Not Found
```

## Pièges courants

- Croire que 404 est une panne serveur : c'est une ressource introuvable.
- Renvoyer 404 pour une page retirée définitivement : 410 le dit plus clairement.

## À retenir

- 404 = ressource introuvable à cette adresse.
- 410 = ressource retirée pour de bon.
