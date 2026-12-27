---
mot: BINARY
titre: BINARY
niveau: 2
voir_aussi: [TEXT, CHAR]
docs:
  - titre: Documentation PostgreSQL – types binaires
    url: https://www.postgresql.org/docs/current/datatype-binary.html
defis:
  - affirmation: "Le type binaire s'appelle BLOB dans tous les moteurs."
    reponse: faux
    explication: "Le nom change : BLOB, BYTEA ou BINARY selon le moteur."
    phrase: "Le nom du type change selon le moteur : BLOB dans SQLite, BYTEA dans PostgreSQL, BINARY ou VARBINARY dans MySQL."
  - affirmation: "Un BLOB SQLite stocke des octets bruts, sans codage de caractères."
    reponse: vrai
    explication: "C'est ce qui permet d'y mettre une image ou un fichier."
    phrase: "Un `BLOB` (SQLite) ou un `BYTEA` (PostgreSQL) stocke des octets bruts, sans codage de caractères."
---

## Définition

**`BINARY`** désigne une donnée stockée en octets bruts, sans codage de caractères, comme une image ou un fichier. Le nom du type change selon le moteur : BLOB dans SQLite, BYTEA dans PostgreSQL, BINARY ou VARBINARY dans MySQL.

## Analogie

Un coffre-fort : on range le contenu tel quel, sans chercher à le lire. L'analogie s'arrête là : la base sait tout de même mesurer ces octets et les comparer.

## En pratique

```sql
CREATE TABLE fichier (id INTEGER PRIMARY KEY, contenu BLOB);
INSERT INTO fichier (id, contenu) VALUES (1, X'48656C6C6F');

SELECT id, typeof(contenu) AS type, length(contenu) AS octets
FROM fichier;
```

## Pièges courants

- Stocker une image dans une colonne TEXT : le codage des caractères la casse, mieux vaut un type binaire.
- Croire que `length` compte des caractères : sur un BLOB, elle compte des octets.

## À retenir

- Un `BLOB` (SQLite) ou un `BYTEA` (PostgreSQL) stocke des octets bruts, sans codage de caractères.
- Pour un fichier, on choisit le type binaire, pas le texte.
- Le nom du type dépend du moteur.
