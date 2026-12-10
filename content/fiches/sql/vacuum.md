---
mot: VACUUM
titre: VACUUM
niveau: 3
voir_aussi: [MVCC, DELETE, SAUVEGARDE]
docs:
  - titre: Documentation SQLite – VACUUM
    url: https://www.sqlite.org/lang_vacuum.html
defis:
  - affirmation: "Après un gros `DELETE`, le fichier SQLite rétrécit tout seul."
    reponse: faux
    explication: "La place est seulement marquée libre ; `VACUUM` reconstruit le fichier."
    phrase: "Après un `DELETE`, la place n'est rendue qu'avec `VACUUM`."
  - affirmation: "`VACUUM INTO 'copie.db'` crée une copie compacte de la base."
    reponse: vrai
    explication: "Une façon simple de sauvegarder."
    phrase: "`VACUUM INTO 'copie.db'` crée une copie compacte de la base."
---

## Définition

**`VACUUM`** reconstruit la base pour **récupérer la place** libérée par les suppressions. Dans PostgreSQL, il recycle aussi les **anciennes versions** de lignes laissées par MVCC.

## Analogie

Ranger un placard après avoir jeté des affaires : les trous disparaissent, le placard se resserre.

## En pratique

```sql
CREATE TABLE log (id INTEGER PRIMARY KEY, message TEXT);
INSERT INTO log (message) VALUES ('a'), ('b'), ('c');
DELETE FROM log WHERE id < 3;
VACUUM;   -- le fichier est reconstruit, plus compact
```

## Pièges courants

- Croire qu'un `DELETE` libère la place sur le disque.
- Le lancer en pleine journée sur une grosse base : il bloque les écritures.

## À retenir

- Après un `DELETE`, la place n'est rendue qu'avec `VACUUM`.
- `VACUUM INTO 'copie.db'` crée une copie compacte de la base.
