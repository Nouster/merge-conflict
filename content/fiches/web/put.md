---
mot: PUT
titre: PUT
niveau: 2
voir_aussi: [PATCH, IDEMPOTENT, CRUD]
docs:
  - titre: MDN – PUT
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Methods/PUT
defis:
  - affirmation: "Avec PUT, on peut envoyer seulement le champ modifié sans risque."
    reponse: faux
    explication: "PUT remplace tout : les champs absents peuvent être effacés."
    phrase: "Envoyer seulement le champ modifié avec PUT : les autres champs peuvent être effacés."
  - affirmation: "Envoyer deux fois le même PUT laisse la ressource dans le même état."
    reponse: vrai
    explication: "PUT est idempotent."
    phrase: "Idempotent : on peut le réessayer."
---

## Définition

**PUT** **remplace** la ressource à l'URL donnée par la représentation envoyée, en entier : les champs absents disparaissent. Il est **idempotent** : l'envoyer deux fois donne le même état qu'une fois.

## Analogie

Remplacer une page d'un classeur par une page neuve : ce que tu n'as pas recopié est perdu.

## En pratique

```http
PUT /profils/7 HTTP/1.1
Host: api.exemple.fr
Content-Type: application/json

{"nom": "Ada", "ville": "Lyon", "email": "ada@exemple.fr"}
```

## Pièges courants

- Envoyer seulement le champ modifié avec PUT : les autres champs peuvent être effacés.
- Croire que PUT et PATCH sont interchangeables.

## À retenir

- Remplace tout.
- Idempotent : on peut le réessayer.
