---
mot: PAGINATE
titre: PAGINATE
niveau: 3
voir_aussi: ["LIMIT", "ORDER", "ORM"]
docs:
  - titre: "Documentation PostgreSQL – LIMIT et OFFSET"
    url: https://www.postgresql.org/docs/current/queries-limit.html
defis:
  - affirmation: "`LIMIT` sans `ORDER BY` donne toujours les mêmes lignes dans le même ordre."
    reponse: faux
    explication: "Sans tri, l'ordre n'est pas garanti d'une requête à l'autre."
    phrase: "Sans `ORDER BY`, les pages peuvent se chevaucher ou manquer des lignes."
  - affirmation: "`LIMIT 20 OFFSET 40` renvoie les lignes 41 à 60 du résultat trié."
    reponse: vrai
    explication: "C'est la méthode de pagination par décalage."
    phrase: "`LIMIT 20 OFFSET 40` donne la page 3 de 20 lignes."
---

## Définition

**Paginer**, c'est **découper un résultat en pages** : `LIMIT` fixe la taille de la page, `OFFSET` saute les lignes des pages précédentes. Un framework (comme Laravel avec `paginate(20)`) écrit cela pour vous.

## Analogie

Un livre : on lit 20 pages à la fois, en repérant le numéro de la page où l'on est.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO client (nom) VALUES ('Ada'), ('Alan'), ('Grace');

SELECT id, nom FROM client
ORDER BY id
LIMIT 2 OFFSET 2;   -- page 2 de 2 lignes
```

## Pièges courants

- Oublier `ORDER BY` : les pages peuvent se chevaucher ou manquer des lignes.
- Utiliser un `OFFSET` très grand : la base lit et jette toutes les lignes précédentes, donc la requête ralentit.

## À retenir

- Sans `ORDER BY`, les pages peuvent se chevaucher ou manquer des lignes.
- `LIMIT 20 OFFSET 40` donne la page 3 de 20 lignes.
- `LIMIT n OFFSET k` pour une page.
- Toujours trier avant de paginer.
