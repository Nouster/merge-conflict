---
mot: INTERNE
titre: 500 Internal Server Error
niveau: 1
voir_aussi: [STATUT, CENTAINE, REPONSE]
docs:
  - titre: MDN – 500 Internal Server Error
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/500
defis:
  - affirmation: "Un 500 veut dire que le client a envoyé de mauvaises données."
    reponse: faux
    explication: "Le problème vient du serveur."
    phrase: "Un 500 dit que le problème vient du serveur."
  - affirmation: "On ne montre jamais la pile d'erreur au visiteur."
    reponse: vrai
    explication: "Elle reste dans les journaux."
    phrase: "On ne montre jamais la pile d'erreur au visiteur."
---

## Définition

Le code **500 Internal Server Error** dit que le **serveur a planté** en traitant une requête pourtant valable : exception non gérée, bug, ressource manquante. Le client n'y peut rien.

## Analogie

Le cuisinier qui fait tomber le plat : la commande était correcte.

## En pratique

```http
GET /livres HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 500 Internal Server Error
Content-Type: application/json

{"erreur": "erreur interne, référence a91f"}
```

## Pièges courants

- Afficher la pile d'erreur Java au visiteur : elle révèle l'intérieur du serveur.
- Répondre 500 pour des données invalides : c'est un 400.

## À retenir

- Un 500 dit que le problème vient du serveur.
- On ne montre jamais la pile d'erreur au visiteur.
