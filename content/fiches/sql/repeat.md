---
mot: REPEAT
titre: REPEAT
niveau: 2
voir_aussi: [CONCAT, LENGTH, RPAD]
docs:
  - titre: Documentation MySQL – fonctions de chaînes
    url: https://dev.mysql.com/doc/refman/8.0/en/string-functions.html
defis:
  - affirmation: "« SQL Server a une fonction `REPEAT`. »"
    reponse: faux
    explication: "SQL Server l'appelle REPLICATE."
    phrase: "SQL Server n'a pas `REPEAT` : il s'appelle `REPLICATE`."
  - affirmation: "« `REPEAT('ab', 3)` renvoie `ababab` dans MySQL. »"
    reponse: vrai
    explication: "Le texte est recopié trois fois à la suite."
    phrase: "`REPEAT('ab', 3)` renvoie `ababab` dans MySQL."
---

## Définition

**`REPEAT(texte, n)`** recopie `texte` **`n` fois** à la suite. Elle existe dans MySQL et PostgreSQL.

## Analogie

Imprimer le même tampon trois fois sur une feuille.

## En pratique

```text
-- MySQL, PostgreSQL
SELECT REPEAT('ab', 3);  -- ababab
```

## Pièges courants

- SQL Server n'a pas `REPEAT` : il s'appelle `REPLICATE`.
- SQLite n'a pas `REPEAT` : il faut un détour, comme une requête récursive.

## À retenir

- `REPEAT('ab', 3)` renvoie `ababab` dans MySQL.
- Le résultat grossit vite : un grand nombre produit un texte très long.
- Pour compléter un texte jusqu'à une longueur donnée, voir `RPAD`.
