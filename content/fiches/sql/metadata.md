---
mot: METADATA
titre: METADATA
niveau: 2
voir_aussi: [CATALOG, DICTIONARY]
docs:
  - titre: Documentation PostgreSQL – information_schema
    url: https://www.postgresql.org/docs/current/information-schema.html
defis:
  - affirmation: "Les métadonnées sont les lignes saisies par les utilisateurs."
    reponse: faux
    explication: "Ce sont des données sur la structure."
    phrase: "Ce sont des données sur la structure."
  - affirmation: "Le nom et le type d'une colonne sont des métadonnées."
    reponse: vrai
    explication: "Ils décrivent la colonne, pas la valeur."
    phrase: "Ils décrivent la colonne, pas la valeur."
---

## Définition

Les **métadonnées** sont des données qui décrivent d'autres données : noms de tables, types de colonnes, tailles. Elles ne contiennent pas les valeurs métier, mais elles expliquent comment les lire.

## Analogie

C'est l'étiquette d'un bocal : elle indique le contenu, la date et le poids, sans être le contenu. L'analogie tient, car une étiquette ne change pas le contenu.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);

-- SQLite : les métadonnées des colonnes de la table
SELECT name, type, "notnull" FROM pragma_table_info('client');
```

## Pièges courants

- Confondre métadonnées et données : le type d'une colonne n'est pas une valeur de ligne.
- Chercher les métadonnées dans les lignes de la table : elles sont dans le catalogue.

## À retenir

- Métadonnée = donnée sur la structure.
- Nom, type, taille, contrainte sont des métadonnées.
- Le catalogue les stocke.
- Ce sont des données sur la structure.
- Ils décrivent la colonne, pas la valeur.
