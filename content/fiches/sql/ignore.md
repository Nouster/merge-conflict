---
mot: IGNORE
titre: "INSERT IGNORE"
niveau: 2
voir_aussi: [UPSERT, UNIQUE]
docs:
  - titre: Documentation SQLite – ON CONFLICT
    url: https://www.sqlite.org/lang_conflict.html
defis:
  - affirmation: "`INSERT OR IGNORE` corrige la ligne fautive avant de l'insérer."
    reponse: faux
    explication: "Il la saute, simplement."
    phrase: "`INSERT OR IGNORE` saute la ligne fautive."
  - affirmation: "`INSERT OR IGNORE` ne déclenche pas d'erreur sur un doublon."
    reponse: vrai
    explication: "La ligne est ignorée en silence."
    phrase: "`INSERT OR IGNORE` ne déclenche pas d'erreur sur un doublon."
---

## Définition

**`INSERT IGNORE`** (MySQL) saute une ligne en erreur, comme un doublon, et ne laisse qu'un avertissement. SQLite écrit `INSERT OR IGNORE`, PostgreSQL `ON CONFLICT DO NOTHING`.

## Analogie

Un videur qui refuse discrètement ceux qui n'ont pas de billet, sans arrêter la file.

## En pratique

```sql
CREATE TABLE tag (nom TEXT PRIMARY KEY);
INSERT INTO tag VALUES ('sql');
INSERT OR IGNORE INTO tag VALUES ('sql'), ('java');
SELECT count(*) FROM tag;   -- 2
```

## Pièges courants

- L'utiliser hors d'un import : on ne sait plus quelles lignes ont été rejetées.
- Croire qu'il met à jour la ligne existante : c'est le rôle de l'upsert.

## À retenir

- `INSERT OR IGNORE` saute la ligne fautive.
- `INSERT OR IGNORE` ne déclenche pas d'erreur sur un doublon.
