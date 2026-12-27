---
mot: ASCII
titre: ASCII
niveau: 2
voir_aussi: [CHAR, LENGTH]
docs:
  - titre: Documentation PostgreSQL – Fonctions de chaîne
    url: https://www.postgresql.org/docs/current/functions-string.html
defis:
  - affirmation: "`ASCII` renvoie le dernier caractère d'un texte."
    reponse: faux
    explication: "C'est le premier caractère qui est lu."
    phrase: "Fonction qui donne le code numérique du premier caractère."
  - affirmation: "`ASCII('A')` renvoie 65 dans PostgreSQL."
    reponse: vrai
    explication: "65 est le code ASCII de la lettre A."
    phrase: "`ASCII('A')` renvoie 65 dans PostgreSQL."
---

## Définition

**`ASCII`** est une fonction qui donne le code numérique du premier caractère d'un texte. Elle sert à connaître le code d'une lettre, par exemple pour trier ou contrôler des données.

## Analogie

C'est comme lire le numéro d'une case dans un tableau de codes : on donne une lettre, on obtient son numéro. Elle ne regarde que la première case du mot.

## En pratique

```text
-- PostgreSQL et MySQL
SELECT ASCII('A');     -- 65
SELECT ASCII('abc');   -- 97 : seul le premier caractère compte

-- SQLite n'a pas ASCII : on utilise unicode('A') (qui donne aussi 65)
```

## Pièges courants

- Croire que `ASCII` lit tout le texte : elle ne regarde que le premier caractère.
- Chercher `ASCII` dans SQLite : cette base utilise `unicode`.

## À retenir

- `ASCII(texte)` donne le code du premier caractère.
- Le nom exact dépend du moteur : `ASCII` ou `unicode`.
- Fonction qui donne le code numérique du premier caractère.
- `ASCII('A')` renvoie 65 dans PostgreSQL.
