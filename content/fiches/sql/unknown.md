---
mot: UNKNOWN
titre: UNKNOWN
niveau: 1
voir_aussi: [WHERE, "NULL", FILTERING]
docs:
  - titre: Documentation SQLite – langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "NULL = NULL renvoie vrai."
    reponse: faux
    explication: "Le résultat est inconnu, pas vrai : on utilise IS NULL."
    phrase: "NULL = NULL n'est pas vrai, il est inconnu."
  - affirmation: "Une condition inconnue n'est pas retenue par WHERE."
    reponse: vrai
    explication: "WHERE ne garde que les lignes où la condition est vraie."
    phrase: "Une condition inconnue n'est pas retenue par WHERE."
---

## Définition

**`UNKNOWN`** est le troisième résultat logique, à côté de vrai et faux. En SQL, une comparaison avec `NULL` donne `UNKNOWN`, et `WHERE` ne garde que les lignes dont la condition est vraie.

## Analogie

Une réponse « je ne sais pas » à une question sur une personne absente : on ne peut ni dire oui, ni dire non.

## En pratique

```sql
CREATE TABLE avis (id INTEGER PRIMARY KEY, note INTEGER);
INSERT INTO avis (note) VALUES (5), (NULL);

SELECT id, note = 5 AS egal_cinq FROM avis ORDER BY id;
SELECT id FROM avis WHERE note IS NULL;
```

## Pièges courants

- Écrire `WHERE note = NULL` : la condition n'est jamais vraie.
- Croire que `NOT (note = 5)` attrape les lignes `NULL` : elles restent inconnues et sont exclues.

## À retenir

- NULL = NULL n'est pas vrai, il est inconnu.
- Une condition inconnue n'est pas retenue par WHERE.
- Tester les absences avec IS NULL.
