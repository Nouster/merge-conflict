---
mot: TRI
titre: Tri (ORDER BY)
niveau: 2
voir_aussi: [SELECT, INDEX, AGREGAT]
docs:
  - titre: Documentation PostgreSQL – Sorting Rows (ORDER BY)
    url: https://www.postgresql.org/docs/current/queries-order.html
---

## Définition

**`ORDER BY`** trie le résultat sur une ou plusieurs colonnes, en ordre croissant (`ASC`, par défaut) ou décroissant (`DESC`). **Sans `ORDER BY`, l'ordre n'est jamais garanti**, même s'il semble stable. Avec `LIMIT`, on obtient « les 10 premiers ».

## Analogie

Ranger des copies par note décroissante, puis par nom pour départager les ex æquo.

## En pratique

```sql
CREATE TABLE joueur (nom TEXT, score INTEGER);
INSERT INTO joueur VALUES ('Ada', 1500), ('Alan', 1500), ('Grace', 2100), ('Linus', 900);
SELECT nom, score
FROM joueur
ORDER BY score DESC, nom ASC
LIMIT 3;          -- Grace, Ada, Alan
```

## Pièges courants

- Compter sur l'ordre d'insertion.
- Paginer avec `LIMIT … OFFSET` sans tri stable : des lignes apparaissent deux fois.
- Trier des nombres stockés comme du texte : « 10 » avant « 9 ».

## À retenir

- Pas d'`ORDER BY`, pas d'ordre garanti.
- Plusieurs colonnes pour départager.
- `LIMIT` pour les premiers résultats.
