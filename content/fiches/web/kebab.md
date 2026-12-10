---
mot: KEBAB
titre: Kebab-case
niveau: 2
voir_aussi: [SLUG, MINUSCULE, CONVENTION]
docs:
  - titre: Google – Guide de style des URL
    url: https://developers.google.com/search/docs/crawling-indexing/url-structure?hl=fr
defis:
  - affirmation: "En kebab-case, on sépare les mots par des tirets bas."
    reponse: faux
    explication: "Par des tirets simples."
    phrase: "En kebab-case, les mots en minuscules sont reliés par des tirets simples."
  - affirmation: "Le kebab-case est le plus courant dans les chemins d'URL."
    reponse: vrai
    explication: "Lisible et sans majuscules."
    phrase: "C'est la casse la plus courante dans les chemins d'URL."
---

## Définition

Le **kebab-case** écrit les mots **en minuscules**, reliés par des **tirets** : `bons-de-commande`. C'est la casse la plus répandue dans les chemins d'URL. On l'oppose au `camelCase` (`bonsDeCommande`) et au `snake_case` (`bons_de_commande`).

## Analogie

Des morceaux enfilés sur une brochette : tous à la suite, reliés par la même tige.

## En pratique

```http
GET /bons-de-commande/12 HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Mélanger `bons-de-commande` et `bonsDeCommande` dans la même API.
- Confondre le tiret `-` et le tiret bas `_`.

## À retenir

- En kebab-case, les mots en minuscules sont reliés par des tirets simples.
- C'est la casse la plus courante dans les chemins d'URL.
