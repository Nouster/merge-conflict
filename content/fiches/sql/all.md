---
mot: ALL
titre: ALL
niveau: 2
voir_aussi: [UNION, DISTINCT]
docs:
  - titre: Documentation PostgreSQL – UNION
    url: https://www.postgresql.org/docs/current/queries-union.html
defis:
  - affirmation: "`UNION ALL` supprime les doublons."
    reponse: faux
    explication: "C'est `UNION` seul qui les supprime ; `ALL` les conserve."
    phrase: "Après `UNION`, il conserve les doublons."
  - affirmation: "`UNION ALL` peut être plus rapide que `UNION`."
    reponse: vrai
    explication: "La base n'a pas à chercher les doublons."
    phrase: "Il évite la recherche de doublons."
---

## Définition

**`ALL`** s'écrit après `UNION` pour fusionner deux résultats. Après `UNION`, il conserve les doublons, donc la base n'a pas à les chercher.

## Analogie

Mettre deux listes de courses bout à bout : on garde tout, même les articles écrits deux fois. Sans `ALL`, on barre les doublons avant de rendre la liste.

## En pratique

```sql
CREATE TABLE a (v INTEGER);
CREATE TABLE b (v INTEGER);
INSERT INTO a VALUES (1), (2);
INSERT INTO b VALUES (2), (3);

-- 4 lignes : 1, 2, 2, 3 (le 2 apparaît deux fois)
SELECT v FROM a
UNION ALL
SELECT v FROM b;
```

## Pièges courants

- Croire que `UNION ALL` supprime les doublons : c'est `UNION` seul qui le fait.
- Oublier que les deux `SELECT` doivent avoir le même nombre de colonnes et des types compatibles.

## À retenir

- `UNION` retire les doublons ; `UNION ALL` les garde.
- Il évite la recherche de doublons : `UNION ALL` est souvent plus rapide.
- Utiliser `ALL` quand les doublons sont sans importance ou impossibles.
- Après `UNION`, il conserve les doublons.
- Il évite la recherche de doublons.
