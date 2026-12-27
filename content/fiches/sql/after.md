---
mot: AFTER
titre: AFTER
niveau: 3
voir_aussi: [BEFORE, TRIGGER, INSERT]
docs:
  - titre: SQLite – CREATE TRIGGER
    url: https://www.sqlite.org/lang_createtrigger.html
defis:
  - affirmation: "Un trigger `AFTER` s'exécute avant l'écriture de la ligne."
    reponse: faux
    explication: "`AFTER` s'exécute après l'écriture ; `BEFORE` s'exécute avant."
    phrase: "`AFTER` s'exécute après l'écriture de la ligne."
  - affirmation: "Dans un trigger `AFTER` sur DELETE, `OLD` contient la ligne supprimée."
    reponse: vrai
    explication: "`OLD` donne les valeurs de la ligne avant la suppression."
    phrase: "`OLD` donne accès à la ligne supprimée."
---

## Définition

Un trigger **`AFTER`** s'exécute **après** l'instruction qui modifie la table (INSERT, UPDATE ou DELETE). Il voit donc la ligne déjà écrite : c'est le bon moment pour journaliser une action ou mettre à jour une autre table.

## Analogie

Le facteur qui signe le registre une fois le colis déposé : le colis est déjà là, il ne fait que noter l'événement.

## En pratique

```sql
CREATE TABLE t (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE journal (action TEXT, id_ligne INTEGER);
CREATE TRIGGER log_suppr AFTER DELETE ON t
BEGIN
  INSERT INTO journal (action, id_ligne) VALUES ('suppression', OLD.id);
END;
INSERT INTO t VALUES (1, 'Ada');
DELETE FROM t WHERE id = 1;
SELECT * FROM journal;
```

## Pièges courants

- En PostgreSQL, un trigger appelle une fonction (`EXECUTE FUNCTION`) : la syntaxe ci-dessus est celle de SQLite.
- `OLD` n'existe pas sur un INSERT, et `NEW` n'existe pas sur un DELETE.

## À retenir

- `AFTER` s'exécute après l'écriture de la ligne ; `BEFORE` avant.
- `OLD` donne accès à la ligne supprimée ; `NEW` à la ligne écrite.
- Un trigger `AFTER` sert surtout à journaliser ou propager, pas à valider une donnée.
- `AFTER` s'exécute après l'écriture de la ligne.
- `OLD` donne accès à la ligne supprimée.
