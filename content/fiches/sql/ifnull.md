---
mot: IFNULL
titre: IFNULL
niveau: 2
voir_aussi: [COALESCE, "NULL", NULLIF]
docs:
  - titre: Documentation SQLite – fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html
defis:
  - affirmation: "« `IFNULL` accepte autant d'arguments qu'on veut. »"
    reponse: faux
    explication: "Il n'en prend que deux ; au-delà, on passe à COALESCE."
    phrase: "`IFNULL` n'accepte que deux arguments : pour plusieurs valeurs, on utilise `COALESCE`."
  - affirmation: "« `IFNULL(ville, 'inconnue')` remplace une ville vide par `inconnue`. »"
    reponse: vrai
    explication: "Si la ville vaut NULL, on obtient le texte de remplacement."
    phrase: "`IFNULL(ville, 'inconnue')` remplace une ville vide par `inconnue`."
---

## Définition

**`IFNULL(valeur, remplacement)`** renvoie `valeur`, sauf si elle vaut `NULL` : elle renvoie alors `remplacement`. Elle existe dans MySQL et SQLite.

## Analogie

Une étiquette de prix vide : on écrit « sur demande » à la place.

## En pratique

```sql
CREATE TABLE client (nom TEXT, ville TEXT);
INSERT INTO client VALUES ('Ana', NULL), ('Ben', 'Lyon');
SELECT nom, IFNULL(ville, 'inconnue') AS ville FROM client;
-- Ana | inconnue ; Ben | Lyon
```

## Pièges courants

- `IFNULL` n'accepte que deux arguments : pour plusieurs valeurs, on utilise `COALESCE`.
- Ne pas confondre avec `ISNULL` : dans SQL Server, `ISNULL(a, b)` fait la même chose, mais dans MySQL `ISNULL(x)` teste seulement si `x` est NULL.

## À retenir

- `IFNULL(valeur, remplacement)` ne remplace qu'un `NULL`.
- `IFNULL(ville, 'inconnue')` remplace une ville vide par `inconnue`.
- `COALESCE` est la version standard, qui prend autant d'arguments qu'on veut.
