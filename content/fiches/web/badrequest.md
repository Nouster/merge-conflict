---
mot: BADREQUEST
titre: 400 Bad Request
niveau: 1
voir_aussi: [STATUT, CORPS, REQUETE]
docs:
  - titre: MDN – 400 Bad Request
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/400
defis:
  - affirmation: "Un 400 signale un bug du serveur."
    reponse: faux
    explication: "C'est la requête du client qui est mal formée."
    phrase: "Un 400 dit que la requête du client est mal formée."
  - affirmation: "Une bonne réponse 400 explique ce qui ne va pas."
    reponse: vrai
    explication: "Le client peut corriger."
    phrase: "Une bonne réponse 400 explique ce qui ne va pas."
---

## Définition

Le code **400 Bad Request** dit que la **requête du client est mal formée** : JSON cassé, champ obligatoire absent, valeur impossible. Le serveur refuse de la traiter.

## Analogie

Un formulaire administratif rendu avec des cases vides : le guichet le refuse.

## En pratique

```http
POST /livres HTTP/1.1
Content-Type: application/json

{"pages": 412}

HTTP/1.1 400 Bad Request
Content-Type: application/json

{"erreur": "le champ titre est obligatoire"}
```

## Pièges courants

- Répondre 500 quand c'est le client qui s'est trompé.
- Répondre 400 sans dire ce qui ne va pas.

## À retenir

- Un 400 dit que la requête du client est mal formée.
- Une bonne réponse 400 explique ce qui ne va pas.
