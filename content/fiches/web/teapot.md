---
mot: TEAPOT
titre: 418 I'm a teapot
niveau: 1
voir_aussi: [STATUT, CENTAINE, REPONSE]
docs:
  - titre: MDN – 418 I'm a teapot
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/418
defis:
  - affirmation: "Le code 418 sert dans les vraies API pour signaler une surcharge."
    reponse: faux
    explication: "C'est une blague, pas un vrai usage."
    phrase: "C'est une blague, pas un vrai usage."
  - affirmation: "Le 418 vient d'une RFC du 1er avril 1998."
    reponse: vrai
    explication: "Le protocole de la cafetière (HTCPCP)."
    phrase: "Le 418 vient d'une RFC du 1er avril 1998."
---

## Définition

Le code **418 I'm a teapot** est une **blague** : une RFC du 1er avril 1998 décrit un protocole pour piloter des cafetières, et une théière qui refuse de faire du café répond 418. Certains serveurs l'implémentent pour rire.

## Analogie

Le poisson d'avril collé dans le dos d'un collègue.

## En pratique

```http
GET /cafe HTTP/1.1
Host: theiere.exemple.fr

HTTP/1.1 418 I'm a teapot
```

## Pièges courants

- S'en servir pour une vraie erreur : personne ne comprendra.
- Croire que tous les codes de la liste ont un usage sérieux.

## À retenir

- C'est une blague, pas un vrai usage.
- Le 418 vient d'une RFC du 1er avril 1998.
