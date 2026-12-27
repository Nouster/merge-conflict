---
mot: MANY
titre: MANY
niveau: 1
voir_aussi: ["ETRANGERE", "RELATION", "JOINTURE"]
docs:
  - titre: "Documentation PostgreSQL – Clés étrangères"
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "Dans une relation un-à-plusieurs, le côté « plusieurs » porte la clé étrangère."
    reponse: vrai
    explication: "Plusieurs commandes pointent vers un même client."
    phrase: "Le côté « plusieurs » porte la clé étrangère."
  - affirmation: "Une relation plusieurs-à-plusieurs se fait avec une clé étrangère dans une seule table."
    reponse: faux
    explication: "Il faut une table de liaison qui porte deux clés étrangères."
    phrase: "Mettre la clé étrangère du côté « un » : elle ne peut pointer que vers une seule ligne."
---

## Définition

**Many** (plusieurs) désigne le côté multiple d’une relation : un client a plusieurs commandes, donc la table `commande` porte la clé étrangère vers `client`.

## Analogie

Un professeur et ses élèves : chaque élève indique son professeur ; un professeur a plusieurs élèves.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
CREATE TABLE commande (
  id INTEGER PRIMARY KEY,
  client_id INTEGER REFERENCES client(id)
);
INSERT INTO client VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO commande VALUES (10, 1), (11, 1), (12, 2);

SELECT c.nom, COUNT(*) AS nb
FROM commande o JOIN client c ON c.id = o.client_id
GROUP BY c.nom;
```

## Pièges courants

- Mettre la clé étrangère du côté « un » : elle ne peut pointer que vers une seule ligne.
- Oublier la table de liaison pour une relation plusieurs-à-plusieurs.

## À retenir

- Le côté « plusieurs » porte la clé étrangère.
- Plusieurs-à-plusieurs = table de liaison.
- La clé étrangère garantit le lien.
