---
mot: BLOB
titre: BLOB (Binary Large Object)
niveau: 3
voir_aussi: [VIEW, BTREE]
docs:
  - titre: SQLite – Datatypes (BLOB)
    url: https://www.sqlite.org/datatype3.html
defis:
  - affirmation: "Un `BLOB` se cherche avec `LIKE` comme un texte."
    reponse: faux
    explication: "Ce sont des octets bruts, sans encodage de caractères."
    phrase: "Chercher du texte dans un `BLOB` avec `LIKE` : ce sont des octets, pas du texte."
  - affirmation: "Pour un gros fichier, on stocke souvent son chemin ou une URL plutôt que le fichier."
    reponse: vrai
    explication: "Un fichier lourd alourdit la base et ses sauvegardes."
    phrase: "Pour les gros fichiers, préférer un chemin ou une URL."
---

## Définition

Un **`BLOB`** (Binary Large OBject) stocke des octets bruts, sans interprétation : image, PDF, fichier audio. La base conserve le contenu tel quel. Le nom varie selon le SGBD (`BYTEA` en PostgreSQL, `BLOB`, `MEDIUMBLOB` ou `LONGBLOB` en MySQL).

## Analogie

Un colis scellé confié à la poste : elle le transporte sans l'ouvrir. Limite : un colis lourd coûte cher à garder, on garde souvent seulement l'adresse.

## En pratique

```sql
CREATE TABLE fichier (id INTEGER PRIMARY KEY, contenu BLOB);
INSERT INTO fichier (id, contenu) VALUES (1, X'89504E47');

SELECT id, length(contenu) AS octets FROM fichier;
```

## Pièges courants

- Chercher du texte dans un `BLOB` avec `LIKE` : ce sont des octets, pas du texte.
- Stocker de gros fichiers dans la base : les sauvegardes deviennent lourdes.
- Confondre `BLOB` et `TEXT` : le second a un encodage et un tri de caractères.

## À retenir

- `BLOB` : octets bruts, sans interprétation.
- Le nom change selon le SGBD (`BYTEA` en PostgreSQL).
- Pour les gros fichiers, préférer un chemin ou une URL.
