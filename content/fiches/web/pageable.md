---
mot: PAGEABLE
titre: "Pagination"
niveau: 2
voir_aussi: [CURSOR, FIELDS]
docs:
  - titre: "MDN – Glossaire : API"
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - affirmation: "Un décalage élevé oblige la base à parcourir les lignes précédentes, donc à ralentir."
    reponse: vrai
    explication: "Le serveur doit compter et ignorer les lignes avant d'en renvoyer une nouvelle."
    phrase: "Utiliser un décalage élevé sur une grande table : la base parcourt toutes les lignes précédentes."
  - affirmation: "Changer la taille de lot n'a aucun effet sur les lignes renvoyées."
    reponse: faux
    explication: "Une autre taille de lot change le découpage, donc les numéros de page désignent d'autres lignes."
    phrase: "Changer la taille de lot entre deux appels : les numéros de page ne désignent plus les mêmes lignes."
---

## Définition

Une ressource **paginable** est une liste découpée en lots : le client demande un numéro de lot et sa taille, par exemple `page=3&size=20`. Spring nomme `Pageable` l'objet qui porte ces paramètres.

## Analogie

Les pages d'un catalogue : on en feuillette une à la fois au lieu d'ouvrir le registre entier.

## En pratique

```http
GET /articles?page=3&size=20 HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Utiliser un décalage élevé sur une grande table : la base parcourt toutes les lignes précédentes.
- Changer la taille de lot entre deux appels : les numéros de page ne désignent plus les mêmes lignes.

## À retenir

- Un lot se demande par son numéro et sa taille.
- Un curseur est plus stable qu'un numéro de page.
