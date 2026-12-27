---
mot: REGEXP
titre: REGEXP
niveau: 2
voir_aussi: [LIKE, PATTERN, WILDCARD]
docs:
  - titre: Documentation MySQL – REGEXP
    url: https://dev.mysql.com/doc/refman/8.0/en/regexp.html
defis:
  - affirmation: "`REGEXP` existe partout avec la même syntaxe."
    reponse: faux
    explication: "PostgreSQL utilise `~`, et SQLite n'a pas d'opérateur par défaut."
    phrase: "PostgreSQL utilise `~`, pas `REGEXP`."
  - affirmation: "`LIKE` ne sait pas faire les motifs complets d'une expression régulière."
    reponse: vrai
    explication: "`REGEXP` accepte les expressions régulières, plus riches."
    phrase: "`REGEXP` accepte les expressions régulières."
---

## Définition

**`REGEXP`** est un opérateur de MySQL qui compare un texte à une expression régulière. Il permet des motifs plus riches que `LIKE`, comme « commence par A puis trois chiffres ».

## Analogie

C'est un filtre de recherche avancé : au lieu de chercher un mot précis, on décrit une forme. L'analogie ne tient pas pour la syntaxe, qui varie beaucoup d'une base à l'autre.

## En pratique

```text
-- MySQL : les noms qui commencent par A
SELECT nom FROM client WHERE nom REGEXP '^A';

-- PostgreSQL : le même filtre avec l'opérateur ~
SELECT nom FROM client WHERE nom ~ '^A';
```

## Pièges courants

- Supposer que `REGEXP` marche partout : la syntaxe change selon le moteur.
- Utiliser une expression régulière quand un `LIKE` suffit : c'est moins lisible.

## À retenir

- `REGEXP` = motif d'expression régulière (MySQL).
- PostgreSQL utilise `~`.
- Pour un motif simple, `LIKE` reste plus lisible.
- PostgreSQL utilise `~`, pas `REGEXP`.
- `REGEXP` accepte les expressions régulières.
