---
mot: TRACEID
titre: "Identifiant de suivi"
niveau: 2
voir_aussi: [ERRORCODE, MIDDLEWARE]
docs:
  - titre: "W3C – Trace Context"
    url: https://www.w3.org/TR/trace-context/
defis:
  - affirmation: "Générer un nouvel identifiant à chaque service coupe le lien entre les journaux."
    reponse: vrai
    explication: "Les journaux ne se relient plus à une même requête si l'identifiant change."
    phrase: "Générer un nouvel identifiant à chaque service : la chaîne de la requête est coupée."
  - affirmation: "Un identifiant de suivi peut sans risque contenir des données personnelles."
    reponse: faux
    explication: "Il circule dans les en-têtes et les journaux ; il ne doit rien révéler."
    phrase: "Mettre des données personnelles dans l'identifiant : il circule dans les journaux."
---

## Définition

Un **identifiant de suivi** est une valeur unique, transmise de service en service avec la requête, pour relier entre eux les journaux d'une même opération. Il doit être transmis tel quel à chaque service.

## Analogie

Le numéro de colis suivi par tous les transporteurs d'une chaîne logistique.

## En pratique

```http
GET /commandes/9 HTTP/1.1
Host: api.exemple.fr
X-Trace-Id: 7f3a9c2e
```

## Pièges courants

- Générer un nouvel identifiant à chaque service : la chaîne de la requête est coupée.
- Mettre des données personnelles dans l'identifiant : il circule dans les journaux.

## À retenir

- Un même identifiant suit la requête partout.
- Il ne doit contenir aucune donnée personnelle.
