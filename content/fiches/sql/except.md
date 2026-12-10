---
mot: EXCEPT
titre: EXCEPT
niveau: 3
voir_aussi: [INTERSECT, UNION, ORPHELIN, EXISTS]
docs:
  - titre: Documentation SQLite – SELECT composé
    url: https://www.sqlite.org/lang_select.html#compound_select_statements
defis:
  - affirmation: "`A EXCEPT B` et `B EXCEPT A` donnent le même résultat."
    reponse: faux
    explication: "L'ordre compte : on retire le second du premier."
    phrase: "`A EXCEPT B` retire de A ce qui est dans B."
  - affirmation: "Oracle appelle cet opérateur `MINUS`."
    reponse: vrai
    explication: "Le sens est le même."
    phrase: "Oracle appelle cet opérateur `MINUS`."
---

## Définition

**`EXCEPT`** garde les lignes du **premier** résultat qui **n'apparaissent pas** dans le second. Il retire aussi les doublons.

## Analogie

La liste des invités moins la liste de ceux qui ont répondu : il reste ceux à relancer.

## En pratique

```sql
CREATE TABLE client (id INTEGER);
CREATE TABLE commande (client_id INTEGER);
INSERT INTO client VALUES (1), (2), (3);
INSERT INTO commande VALUES (1), (3);
SELECT id FROM client EXCEPT SELECT client_id FROM commande;   -- 2 : jamais commandé
```

## Pièges courants

- Inverser les deux requêtes : `A EXCEPT B` n'est pas `B EXCEPT A`.
- L'utiliser quand on a besoin d'autres colonnes que la clé : `NOT EXISTS` est plus souple.

## À retenir

- `A EXCEPT B` retire de A ce qui est dans B.
- Oracle appelle cet opérateur `MINUS`.
