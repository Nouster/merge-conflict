---
mot: NAME
titre: NAME
niveau: 1
voir_aussi: ["ALIAS", "KEYWORD", "TABLE"]
docs:
  - titre: "Documentation PostgreSQL – Mots-clés SQL"
    url: https://www.postgresql.org/docs/current/sql-keywords-appendix.html
defis:
  - affirmation: "`name` est un mot réservé qu’on ne peut jamais utiliser comme colonne."
    reponse: faux
    explication: "`name` n’est pas réservé en SQLite ni en PostgreSQL."
    phrase: "Dans une jointure, deux tables ont une colonne `name` : sans préfixe, la requête est ambiguë."
  - affirmation: "Une colonne `name` est très courante pour stocker un nom."
    reponse: vrai
    explication: "Elle est fréquente, mais pas obligatoire."
    phrase: "`name` est une colonne très courante."
---

## Définition

**Name** est le mot anglais pour « nom ». Très courant comme colonne, il désigne le nom d’une personne, d’un produit ou d’un objet.

## Analogie

L’étiquette d’un bocal : elle indique ce qu’il contient, comme la colonne name indique le nom de la ligne.

## En pratique

```sql
CREATE TABLE produit (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO produit (name) VALUES ('Clé USB'), ('Câble');

SELECT id, name FROM produit ORDER BY name;
```

## Pièges courants

- Dans une jointure, deux tables ont une colonne `name` : sans préfixe, la requête est ambiguë.
- Oublier `NOT NULL` sur un nom obligatoire : des lignes sans nom apparaissent.

## À retenir

- `name` est une colonne très courante.
- Préfixer par la table dans une jointure.
- Un nom obligatoire se déclare `NOT NULL`.
