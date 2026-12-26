---
mot: BIGINT
titre: BIGINT
niveau: 1
voir_aussi: [INTEGER, INT, DECIMAL]
docs:
  - titre: Documentation SQLite – Types de données
    url: https://www.sqlite.org/datatype3.html
defis:
  - affirmation: "Dans SQLite, `BIGINT PRIMARY KEY` fait de la colonne un identifiant auto-incrémenté, comme `INTEGER PRIMARY KEY`."
    reponse: faux
    explication: "Seul le type exact INTEGER PRIMARY KEY devient l'alias du rowid."
    phrase: "Croire que `BIGINT PRIMARY KEY` s'auto-incrémente dans SQLite : seul `INTEGER PRIMARY KEY` le fait."
  - affirmation: "`BIGINT` permet de stocker des entiers bien plus grands que `INT`."
    reponse: vrai
    explication: "BIGINT occupe 8 octets, contre 4 pour INT en général."
    phrase: "`BIGINT` : entier sur 8 octets, très grande plage."
---

## Définition

**`BIGINT`** est un type **entier sur 8 octets**, pour les très grands nombres : identifiants d'une grosse table, compteurs, horodatages en millisecondes. Il stocke des nombres de l'ordre de 9 milliards de milliards.

## Analogie

Un compteur kilométrique à 6 chiffres qui ne suffit plus : on passe à un compteur à 19 chiffres, plus cher en place, mais qui ne déborde pas.

## En pratique

```sql
CREATE TABLE evenement (id BIGINT PRIMARY KEY, lignes BIGINT NOT NULL);
INSERT INTO evenement (id, lignes) VALUES (9223372036854775807, 42);

-- la plus grande valeur possible d'un BIGINT signé
SELECT id, lignes FROM evenement;
```

## Pièges courants

- Croire que `BIGINT PRIMARY KEY` s'auto-incrémente dans SQLite : seul `INTEGER PRIMARY KEY` le fait.
- Lire un `BIGINT` dans du JavaScript : au-delà de 2^53, le nombre perd sa précision.

## À retenir

- `BIGINT` : entier sur 8 octets, très grande plage.
- Pour un identifiant, choisir `BIGINT` si la table peut dépasser quelques milliards de lignes.
- Attention aux conversions dans les langages qui ne gèrent pas les grands entiers.
