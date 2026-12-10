---
mot: PLURIEL
titre: Collections au pluriel
niveau: 2
voir_aussi: [RESSOURCE, ENDPOINT, CONVENTION]
docs:
  - titre: Microsoft – Bonnes pratiques de conception d'API web
    url: https://learn.microsoft.com/fr-fr/azure/architecture/best-practices/api-design
defis:
  - affirmation: "Le pluriel s'emploie seulement pour la liste, `/livre/42` pour un élément."
    reponse: faux
    explication: "On garde le même nom : `/livres/42`."
    phrase: "L'élément garde le nom pluriel : `/livres/42`."
  - affirmation: "`/livres` désigne la collection entière."
    reponse: vrai
    explication: "Tous les livres."
    phrase: "`/livres` désigne toute la collection."
---

## Définition

On nomme les collections au **pluriel** : `/livres`, `/clients`. L'élément se trouve **sous** la collection, avec le même nom : `/livres/42`. Une seule forme pour tout, donc moins d'hésitation pour les clients de l'API.

## Analogie

Le rayon « Romans » d'une bibliothèque : le panneau ne change pas quand on prend un seul livre.

## En pratique

```http
GET /livres HTTP/1.1
Host: api.exemple.fr

GET /livres/42 HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Mélanger `/livre/42` et `/livres` dans la même API.
- Choisir un pluriel irrégulier ou français accentué difficile à taper.

## À retenir

- `/livres` désigne toute la collection.
- L'élément garde le nom pluriel : `/livres/42`.
