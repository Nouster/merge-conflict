---
mot: REMOVE
titre: REMOVE
niveau: 1
voir_aussi: ["DELETE", "DROP", "TRUNCATE"]
docs:
  - titre: "Documentation PostgreSQL – DELETE"
    url: https://www.postgresql.org/docs/current/sql-delete.html
defis:
  - affirmation: "Pour supprimer des lignes en SQL, on écrit `REMOVE`."
    reponse: faux
    explication: "SQL utilise `DELETE`."
    phrase: "`DELETE` sans `WHERE` vide toute la table."
  - affirmation: "`DELETE FROM panier WHERE article = 'lait'` ne supprime que les lignes correspondantes."
    reponse: vrai
    explication: "Le WHERE limite la suppression."
    phrase: "SQL supprime avec `DELETE`."
---

## Définition

Pour retirer des lignes, SQL utilise **`DELETE`**. Le mot anglais *remove* n’est pas une instruction SQL pour les lignes.

## Analogie

Retirer un article précis d’un panier de courses, et pas vider le caddie entier.

## En pratique

```sql
CREATE TABLE panier (id INTEGER PRIMARY KEY, article TEXT);
INSERT INTO panier (article) VALUES ('pain'), ('lait');

DELETE FROM panier WHERE article = 'lait';
SELECT article FROM panier;
```

## Pièges courants

- `DELETE` sans `WHERE` vide toute la table.
- Écrire `REMOVE` : erreur de syntaxe dans les bases SQL courantes.

## À retenir

- SQL supprime avec `DELETE`.
- Toujours un `WHERE` précis.
- `DROP` supprime l’objet entier.
