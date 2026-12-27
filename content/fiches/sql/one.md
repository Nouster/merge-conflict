---
mot: ONE
titre: ONE
niveau: 2
voir_aussi: [MANY, PARENT, RELATION]
docs:
  - titre: Documentation PostgreSQL – Contraintes de clé étrangère
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "La clé étrangère se place du côté ONE."
    reponse: faux
    explication: "Elle se place côté MANY, qui référence une ligne ONE."
    phrase: "Mettre la clé étrangère du côté ONE : une seule valeur ne peut pas pointer vers plusieurs lignes."
  - affirmation: "La clé étrangère est du côté MANY."
    reponse: vrai
    explication: "Chaque ligne MANY porte la référence vers sa ligne ONE."
    phrase: "La clé étrangère est du côté MANY."
---

## Définition

Dans une relation **un-à-plusieurs**, le côté **ONE** est celui qui apparaît une seule fois ; l'autre côté, **MANY**, peut le référencer plusieurs fois. La clé étrangère se place toujours du côté MANY.

## Analogie

Une classe (ONE) et ses élèves (MANY) : chaque élève indique sa classe, pas l'inverse.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id));
INSERT INTO client VALUES (1, 'Ada');
INSERT INTO commande VALUES (10, 1), (11, 1);

-- Un client (ONE) a plusieurs commandes (MANY)
SELECT c.nom, COUNT(m.id) AS nb
FROM client c
JOIN commande m ON m.client_id = c.id
GROUP BY c.nom;
```

## Pièges courants

- Mettre la clé étrangère du côté ONE : une seule valeur ne peut pas pointer vers plusieurs lignes.
- Confondre avec un plusieurs-à-plusieurs, qui exige une table de liaison.

## À retenir

- Côté ONE : la clé primaire.
- La clé étrangère est du côté MANY.
