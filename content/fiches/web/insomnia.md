---
mot: INSOMNIA
titre: Insomnia
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Insomnia
  url: https://developer.konghq.com/insomnia/
defis:
- affirmation: Un client d'API permet de tester un service sans interface web.
  reponse: vrai
  explication: Les variables d'environnement évitent de répéter les valeurs dans les requêtes.
  phrase: Les variables d'environnement évitent de répéter les valeurs dans les requêtes.
- affirmation: Écrire le jeton en dur dans chaque requête est la bonne pratique.
  reponse: faux
  explication: Utiliser une variable d'environnement.
  phrase: 'Écrire le jeton en dur dans chaque requête : utiliser une variable d''environnement.'
---

## Définition

Insomnia est **un client graphique pour composer et tester des appels d'API**. Il permet de rejouer des requêtes HTTP ou GraphQL sans écrire de programme.

## Analogie

Un banc d'essai où l'on branche un appareil pour vérifier sa réponse avant de l'installer.

## En pratique

```text
GET https://api.exemple.com/users/42  # requête composée dans l'outil
Authorization: Bearer {{token}}
Accept: application/json
```

## Pièges courants

- Écrire le jeton en dur dans chaque requête : utiliser une variable d'environnement.
- Partager un export avec des secrets : les retirer avant de le transmettre.

## À retenir

- Les variables d'environnement évitent de répéter les valeurs dans les requêtes.
- Les secrets ne doivent pas partir avec les exports.
