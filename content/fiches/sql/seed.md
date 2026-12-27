---
mot: SEED
titre: SEED
niveau: 1
voir_aussi: [SAMPLE, MIGRATION, INSERT]
docs:
  - titre: Documentation SQLite – INSERT
    url: https://www.sqlite.org/lang_insert.html
defis:
  - affirmation: "Un fichier de données de départ doit contenir les données personnelles réelles des clients."
    reponse: faux
    explication: "Les données de départ sont génériques ou fictives ; les données personnelles ne se versionnent pas."
    phrase: "Il contient des données génériques ou fictives."
  - affirmation: "Une contrainte `UNIQUE` évite les doublons lorsqu'on relance un seed."
    reponse: vrai
    explication: "La base refuse alors la seconde insertion de la même valeur."
    phrase: "Une contrainte `UNIQUE` protège contre les doublons."
---

## Définition

Les **données de départ** (*seed*) sont les lignes insérées dans une base neuve pour qu'elle soit utilisable tout de suite : catégories, paramètres ou comptes de test.

## Analogie

C'est le stock de base d'une boutique le jour de l'ouverture : des rayons déjà remplis avant le premier client.

## En pratique

```sql
CREATE TABLE categorie (id INTEGER PRIMARY KEY, libelle TEXT NOT NULL UNIQUE);
INSERT INTO categorie (libelle) VALUES ('Livres'), ('Jeux');

SELECT libelle
FROM categorie
ORDER BY libelle;
```

## Pièges courants

- Mettre des données personnelles réelles dans un fichier de seed versionné.
- Relancer un seed sans précaution : sans contrainte `UNIQUE`, les lignes sont dupliquées.

## À retenir

- Un seed remplit une base neuve avec ses données de départ.
- Il contient des données génériques ou fictives.
- Une contrainte `UNIQUE` protège contre les doublons.
