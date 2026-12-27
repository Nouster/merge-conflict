---
mot: STAGING
titre: STAGING
niveau: 2
voir_aussi: [COPY, IMPORT, MIGRATION]
docs:
  - titre: Documentation PostgreSQL – COPY
    url: https://www.postgresql.org/docs/current/sql-copy.html
defis:
  - affirmation: "Une table de staging est la version définitive servie aux utilisateurs."
    reponse: faux
    explication: "Elle précède la version définitive ; elle sert au chargement."
    phrase: "Elle précède la version définitive."
  - affirmation: "On charge souvent des données dans une table de staging avant de les vérifier."
    reponse: vrai
    explication: "Ça évite d'abîmer la table finale."
    phrase: "Ça évite d'abîmer la table finale."
---

## Définition

Le **staging** est une zone ou une table tampon qui précède la version définitive. On y charge les données brutes, on les vérifie et on les transforme, puis on les copie dans la table finale.

## Analogie

C'est l'entrepôt de réception d'un magasin : les cartons arrivent, sont contrôlés, puis partent en rayon. L'analogie tient, mais le contrôle ne doit pas être oublié.

## En pratique

```sql
CREATE TABLE import_client (nom TEXT, ville TEXT);   -- zone tampon
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT, ville TEXT);

INSERT INTO import_client VALUES ('Ada', 'Lyon'), ('Alan', ''), ('Grace', 'Paris');

-- On ne copie que les lignes valides
INSERT INTO client (nom, ville)
SELECT nom, ville FROM import_client WHERE ville <> '';
```

## Pièges courants

- Charger directement dans la table finale : une erreur d'import l'abîme.
- Oublier de vider la table tampon entre deux imports.

## À retenir

- Staging = zone tampon avant la version finale.
- On vérifie avant de copier.
- Les données brutes restent utiles pour diagnostiquer.
- Elle précède la version définitive.
- Ça évite d'abîmer la table finale.
