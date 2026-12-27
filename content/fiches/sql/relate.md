---
mot: RELATE
titre: RELATE
niveau: 2
voir_aussi: [RELATION, JOINTURE, MANY]
docs:
  - titre: Documentation PostgreSQL – Tables et jointures
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html
defis:
  - affirmation: "SQL devine seul les liens entre deux tables."
    reponse: faux
    explication: "Il faut écrire la condition `ON` qui relie les colonnes."
    phrase: "Croire qu'une relation existe sans clé : SQL ne relie que ce qu'on lui indique dans `ON`."
  - affirmation: "Une jointure relie deux tables sur une clé commune."
    reponse: vrai
    explication: "C'est le moyen habituel de relier des données de tables différentes."
    phrase: "Une jointure relie deux tables sur une clé commune."
---

## Définition

**Relier** des données, c'est associer les lignes de deux tables grâce à une clé commune, en général une clé étrangère et la clé primaire qu'elle référence. En SQL, cela se fait avec une jointure.

## Analogie

Relier deux fiches grâce au numéro de client écrit sur chacune.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER, total REAL);
INSERT INTO client VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO commande VALUES (10, 1, 20), (11, 2, 7);

SELECT c.nom, m.total
FROM commande m
JOIN client c ON c.id = m.client_id;
```

## Pièges courants

- Relier sur des colonnes sans lien réel, comme un nom et un identifiant.
- Croire qu'une relation existe sans clé : SQL ne relie que ce qu'on lui indique dans `ON`.

## À retenir

- Une jointure relie deux tables sur une clé commune.
- Une clé étrangère documente la relation.
