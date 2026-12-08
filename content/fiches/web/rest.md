---
mot: REST
titre: REST
niveau: 2
voir_aussi: [RESSOURCE, ENDPOINT, STATELESS, HATEOAS]
docs:
  - titre: MDN – REST (glossaire)
    url: https://developer.mozilla.org/fr/docs/Glossary/REST
  - titre: Roy Fielding – Architectural Styles (chapitre 5, REST)
    url: https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm
defis:
  - affirmation: "En REST, l'action se met dans l'URL, comme /supprimerLivre."
    reponse: faux
    explication: "C'est la méthode HTTP qui dit l'action ; l'URL nomme la ressource."
    phrase: "Mettre l'action dans l'URL (`POST /supprimerLivre`) : en REST, c'est la méthode qui dit l'action."
  - affirmation: "REST n'impose pas le format JSON."
    reponse: vrai
    explication: "Le style ne fixe pas le format des représentations."
    phrase: "Croire que JSON est obligatoire : REST ne fixe pas le format."
---

## Définition

**REST** est un style d'architecture pour les API : chaque **ressource** a son URL, et les **méthodes HTTP** standard disent l'action (GET lit, POST crée, PUT remplace, DELETE supprime). Le serveur ne garde pas d'état entre deux appels, et les codes de statut gardent leur sens habituel.

## Analogie

Une bibliothèque bien rangée : chaque livre a sa cote (l'URL) et on fait toujours les mêmes gestes (emprunter, rendre), quel que soit le livre.

## En pratique

```http
GET /livres/42 HTTP/1.1
Host: api.exemple.fr

DELETE /livres/42 HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Mettre l'action dans l'URL (`POST /supprimerLivre`) : en REST, c'est la méthode qui dit l'action.
- Répondre toujours `200` avec un champ « erreur » : les codes de statut existent pour ça.
- Croire que JSON est obligatoire : REST ne fixe pas le format.

## À retenir

- L'URL nomme, la méthode agit.
- Sans état côté serveur entre deux appels.
- Des codes de statut qui veulent dire quelque chose.
