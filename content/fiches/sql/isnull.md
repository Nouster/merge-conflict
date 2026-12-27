---
mot: ISNULL
titre: ISNULL
niveau: 1
voir_aussi: [COALESCE, "NULL", NULLIF]
docs:
  - titre: Documentation SQLite – Fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html
defis:
  - affirmation: "`ISNULL(ville, 'Inconnue')` fonctionne de la même façon dans SQL Server, MySQL et SQLite."
    reponse: faux
    explication: "Dans SQL Server, c'est une fonction à deux arguments ; dans MySQL, ISNULL(x) renvoie 1 ou 0 ; SQLite n'a pas cette fonction."
    phrase: "Reprendre `ISNULL` d'un SQL Server vers SQLite : la fonction n'existe pas, utiliser `COALESCE`."
  - affirmation: "`COALESCE` remplace une valeur absente par la première valeur non vide de sa liste."
    reponse: vrai
    explication: "COALESCE accepte plusieurs arguments et fait partie du standard SQL."
    phrase: "`COALESCE` : la version portable."
---

## Définition

**`ISNULL`** est une fonction de **SQL Server** qui remplace une valeur absente (`NULL`) par une autre. Elle n'accepte que deux arguments. Le standard SQL préfère `COALESCE`, qui fonctionne partout.

## Analogie

Une adresse de livraison : si le champ « ville » est vide, on prend la valeur de secours écrite juste après.

## En pratique

```sql
CREATE TABLE client (nom TEXT, ville TEXT);
INSERT INTO client VALUES ('Ada', 'Lyon'), ('Grace', NULL);

-- équivalent portable de ISNULL(ville, 'Inconnue') de SQL Server
SELECT nom, COALESCE(ville, 'Inconnue') AS ville FROM client;
```

## Pièges courants

- Reprendre `ISNULL` d'un SQL Server vers SQLite : la fonction n'existe pas, utiliser `COALESCE`.
- Supposer que `ISNULL` de MySQL renvoie une valeur de secours : il renvoie 1 si l'argument est NULL, 0 sinon.

## À retenir

- `ISNULL` : fonction propre à SQL Server.
- `COALESCE` : la version portable.
- Toujours vérifier le nom de la fonction dans la doc du SGBD.
