---
mot: LOADDATA
titre: LOADDATA
niveau: 2
voir_aussi: [BULK, CSV, COPY]
docs:
  - titre: Documentation MySQL – LOAD DATA
    url: https://dev.mysql.com/doc/refman/8.0/en/load-data.html
defis:
  - affirmation: "« `LOAD DATA` existe dans PostgreSQL sous ce nom. »"
    reponse: faux
    explication: "PostgreSQL utilise COPY."
    phrase: "PostgreSQL n'a pas `LOAD DATA` : il utilise `COPY`."
  - affirmation: "« `LOAD DATA` est une commande MySQL qui charge vite un fichier CSV. »"
    reponse: vrai
    explication: "C'est l'import massif de MySQL, bien plus rapide qu'une suite d'INSERT."
    phrase: "`LOAD DATA` est une commande MySQL qui charge vite un fichier CSV."
---

## Définition

**`LOAD DATA`** est la commande MySQL qui charge un fichier texte, comme un CSV, dans une table en une seule opération. C'est bien plus rapide qu'une suite d'`INSERT`.

## Analogie

Verser un sac de billes dans un bocal d'un coup, plutôt que les compter une à une.

## En pratique

```text
-- MySQL
LOAD DATA INFILE '/tmp/clients.csv'
INTO TABLE clients
FIELDS TERMINATED BY ','
IGNORE 1 LINES;
```

## Pièges courants

- PostgreSQL n'a pas `LOAD DATA` : il utilise `COPY`.
- `LOCAL` exige que le serveur l'autorise (`local_infile`) ; sans cela, la commande échoue.

## À retenir

- `LOAD DATA` est une commande MySQL qui charge vite un fichier CSV.
- Sans `LOCAL`, le fichier est lu par le serveur, avec ses droits d'accès.
- C'est la version MySQL du chargement massif, à comparer avec `COPY` et `BULK INSERT`.
