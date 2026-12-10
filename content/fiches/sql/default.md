---
mot: DEFAULT
titre: DEFAULT
niveau: 1
voir_aussi: [CREATE, INSERT, ALTER]
docs:
  - titre: Documentation SQLite – CREATE TABLE (DEFAULT)
    url: https://www.sqlite.org/lang_createtable.html#the_default_clause
defis:
  - affirmation: "Un `INSERT` qui écrit `NULL` dans la colonne déclenche la valeur par défaut."
    reponse: faux
    explication: "Elle ne s'applique que si la colonne est absente de l'`INSERT`."
    phrase: "Écrire `NULL` exprès et attendre la valeur par défaut : c'est `NULL` qui est rangé."
  - affirmation: "`DEFAULT CURRENT_TIMESTAMP` remplit une date de création toute seule."
    reponse: vrai
    explication: "La base y met la date et l'heure de l'insertion."
    phrase: "`DEFAULT CURRENT_TIMESTAMP` remplit une date de création toute seule."
---

## Définition

**`DEFAULT`** donne la valeur qu'une colonne reçoit quand un `INSERT` **ne la précise pas**.

## Analogie

Le « sans sucre » par défaut au café : si tu ne dis rien, c'est ce que tu auras.

## En pratique

```sql
CREATE TABLE commande (
  id INTEGER PRIMARY KEY,
  statut TEXT DEFAULT 'nouvelle',
  cree_le TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO commande (id) VALUES (1);
SELECT statut, cree_le FROM commande;   -- nouvelle | date du jour
```

## Pièges courants

- Écrire `NULL` exprès et attendre la valeur par défaut : c'est `NULL` qui est rangé.
- Choisir une valeur par défaut qui cache un oubli, comme `0` pour un prix.

## À retenir

- `DEFAULT` remplit une colonne absente de l'`INSERT`.
- `DEFAULT CURRENT_TIMESTAMP` remplit une date de création toute seule.
