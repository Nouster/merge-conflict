---
mot: USING
titre: USING
niveau: 2
voir_aussi: [JOINTURE, NATURAL, INNER]
docs:
  - titre: Documentation SQLite – SELECT (contrainte de jointure)
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "`USING (client_id)` marche même si les colonnes ont des noms différents."
    reponse: faux
    explication: "Les deux tables doivent avoir une colonne de ce nom."
    phrase: "`USING` exige le même nom de colonne des deux côtés."
  - affirmation: "Avec `USING`, la colonne commune n'apparaît qu'une fois dans `SELECT *`."
    reponse: vrai
    explication: "Avec `ON`, elle apparaît deux fois."
    phrase: "La colonne commune n'apparaît qu'une fois."
---

## Définition

**`USING (colonne)`** est un raccourci de `ON` quand la colonne de jointure porte **le même nom** dans les deux tables.

## Analogie

Deux classeurs rangés par le même numéro de dossier : on dit juste « par numéro ».

## En pratique

```sql
CREATE TABLE client (client_id INTEGER, nom TEXT);
CREATE TABLE commande (id INTEGER, client_id INTEGER);
INSERT INTO client VALUES (1, 'Ada');
INSERT INTO commande VALUES (10, 1);
SELECT * FROM commande JOIN client USING (client_id);   -- 10 | 1 | Ada
```

## Pièges courants

- L'utiliser quand les noms diffèrent (`id` d'un côté, `client_id` de l'autre) : il faut `ON`.
- Préfixer la colonne commune par une table : selon la base, c'est refusé.

## À retenir

- `USING` exige le même nom de colonne des deux côtés.
- La colonne commune n'apparaît qu'une fois.
