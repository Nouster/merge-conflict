---
mot: DECODE
titre: DECODE
niveau: 2
voir_aussi: [CASE, COALESCE]
docs:
  - titre: Documentation Oracle – DECODE
    url: https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/DECODE.html
defis:
  - affirmation: "DECODE est disponible dans PostgreSQL comme dans Oracle."
    reponse: faux
    explication: "DECODE est propre à Oracle ; ailleurs, on utilise CASE."
    phrase: "Croire que DECODE existe partout : seul Oracle le propose, ailleurs il faut CASE."
  - affirmation: "CASE fonctionne dans SQLite, PostgreSQL et MySQL."
    reponse: vrai
    explication: "CASE fait partie du standard SQL, donc il est portable."
    phrase: "`CASE` est le standard : il marche dans SQLite, PostgreSQL et MySQL."
---

## Définition

**`DECODE`** est une fonction Oracle qui compare une valeur à une liste de cas et renvoie le résultat du premier cas identique, avec une valeur par défaut en dernier. Le standard SQL préfère `CASE`, plus lisible et compris par tous les moteurs.

## Analogie

Un tri de courrier par code postal : on compare chaque lettre au code, puis on la range dans la bonne case, la dernière case servant aux cas restants.

## En pratique

```sql
CREATE TABLE client (nom TEXT, ville TEXT);
INSERT INTO client VALUES ('Ada', 'Lyon'), ('Alan', 'Nantes');

-- équivalent portable de DECODE(ville, 'Lyon', 'Rhône', 'Autre')
SELECT nom,
       CASE ville WHEN 'Lyon' THEN 'Rhône' ELSE 'Autre' END AS region
FROM client;
```

## Pièges courants

- Croire que DECODE existe partout : seul Oracle le propose, ailleurs il faut CASE.
- Oublier que sans `ELSE`, un `CASE` renvoie `NULL` : prévoir la valeur par défaut.

## À retenir

- `CASE` est le standard : il marche dans SQLite, PostgreSQL et MySQL.
- `DECODE(valeur, cas, résultat, …)` est la version Oracle du même calcul.
- Pour une valeur par défaut, écrire `ELSE`.
