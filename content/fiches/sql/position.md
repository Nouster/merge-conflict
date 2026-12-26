---
mot: POSITION
titre: POSITION
niveau: 2
voir_aussi: [SUBSTR, LENGTH, STRPOS]
docs:
  - titre: Documentation PostgreSQL – fonctions de chaînes
    url: https://www.postgresql.org/docs/current/functions-string.html
defis:
  - affirmation: "« La première position d'un texte est 0. »"
    reponse: faux
    explication: "La position commence à 1 ; 0 signifie absent."
    phrase: "La position commence à 1 : `POSITION` renvoie `0` si le texte est absent."
  - affirmation: "« `POSITION('@' IN 'ana@mail.fr')` renvoie `4`. »"
    reponse: vrai
    explication: "Le @ est le quatrième caractère de la chaîne."
    phrase: "`POSITION('@' IN 'ana@mail.fr')` renvoie `4`."
---

## Définition

**`POSITION(sous_texte IN texte)`** renvoie le rang où `sous_texte` apparaît pour la première fois dans `texte`. Le premier caractère est en position 1.

## Analogie

Le numéro d'une maison dans une rue : on compte à partir de la première.

## En pratique

```text
-- PostgreSQL, MySQL
SELECT POSITION('@' IN 'ana@mail.fr');  -- 4
```

## Pièges courants

- SQLite n'a pas `POSITION` : il faut `INSTR(texte, sous_texte)`, avec les arguments dans l'autre ordre.
- Confondre le rang et une présence : un rang de 0 veut dire que le texte n'est pas trouvé.

## À retenir

- `POSITION('@' IN 'ana@mail.fr')` renvoie `4`.
- La position commence à 1 : `POSITION` renvoie `0` si le texte est absent.
- `SUBSTR` extrait un morceau de texte à partir de cette position.
