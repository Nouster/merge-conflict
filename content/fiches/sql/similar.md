---
mot: SIMILAR
titre: SIMILAR TO
niveau: 2
voir_aussi: []
docs:
- titre: Documentation SIMILAR TO
  url: https://www.postgresql.org/docs/current/functions-matching.html
defis:
- affirmation: SIMILAR TO exige que le motif couvre toute la valeur.
  reponse: vrai
  explication: Il mêle LIKE et regex.
  phrase: Il mêle LIKE et regex.
- affirmation: SIMILAR TO réussit dès qu'un seul morceau de la valeur suit le motif.
  reponse: faux
  explication: Le motif doit couvrir toute la chaîne.
  phrase: 'Croire qu''il cherche un morceau : le motif doit couvrir toute la chaîne.'
---

## Définition

Prédicat SQL qui **teste un motif mêlant jokers de LIKE et opérateurs d'expression régulière**. Il doit correspondre à toute la chaîne.

## Analogie

Un pochoir qui doit recouvrir le mot entier, pas seulement un morceau.

## En pratique

```text
-- PostgreSQL
SELECT code FROM produit
WHERE code SIMILAR TO '(FR|BE)-[0-9]+';  -- alternative et répétition
```

## Pièges courants

- Croire qu'il cherche un morceau : le motif doit couvrir toute la chaîne.
- Utiliser le point comme joker : le joker est le souligné.

## À retenir

- Il mêle LIKE et regex.
- Le motif porte sur la chaîne entière.
