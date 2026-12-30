---
mot: EMPTY
titre: EMPTY
niveau: 1
voir_aussi: [COUNT, "NULL", TABLE]
docs:
  - titre: Documentation SQLite – Fonctions d'agrégation
    url: https://www.sqlite.org/lang_aggfunc.html
defis:
  - affirmation: "Une table vide n'existe plus dans la base."
    reponse: faux
    explication: "Elle garde sa structure et ses colonnes, seules les lignes manquent."
    phrase: "Une table vide garde sa structure."
  - affirmation: "`COUNT(*)` sur une table vide renvoie 0."
    reponse: vrai
    explication: "Il compte les lignes, il n'y en a aucune."
    phrase: "`COUNT(*)` renvoie `0` quand il n'y a aucune ligne."
---

## Définition

Une table **vide** a une structure, mais aucune ligne. Compter ses lignes donne `0`, et une fonction comme `MAX` y renvoie `NULL`.

## Analogie

C'est une étagère vide : elle est bien là, avec ses rayons, mais il n'y a aucun livre dessus.

## En pratique

```sql
CREATE TABLE avis (id INTEGER PRIMARY KEY, note INTEGER);

SELECT COUNT(*) AS nombre, MAX(note) AS meilleure
FROM avis;
```

## Pièges courants

- Attendre `0` de `MAX` sur une table vide : on obtient `NULL`.
- Croire qu'une table vide n'a plus de colonnes.

## À retenir

- Une table vide garde sa structure.
- `COUNT(*)` renvoie `0` quand il n'y a aucune ligne.
- `MAX` renvoie `NULL` sur une table vide.
