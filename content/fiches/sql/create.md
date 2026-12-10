---
mot: CREATE
titre: CREATE
niveau: 1
voir_aussi: [TABLE, TYPE, DROP, ALTER]
docs:
  - titre: Documentation SQLite – CREATE TABLE
    url: https://www.sqlite.org/lang_createtable.html
defis:
  - affirmation: "`CREATE TABLE` remplace une table qui existe déjà."
    reponse: faux
    explication: "Il échoue ; `IF NOT EXISTS` évite l'erreur sans rien remplacer."
    phrase: "Croire que `CREATE TABLE` écrase l'ancienne table : il échoue si elle existe."
  - affirmation: "On donne à chaque colonne un nom et un type dans `CREATE TABLE`."
    reponse: vrai
    explication: "`CREATE TABLE client (id INTEGER, nom TEXT)`."
    phrase: "On donne à chaque colonne un nom et un type."
---

## Définition

**`CREATE`** fabrique un objet de la base. **`CREATE TABLE`** décrit une nouvelle table : son nom, puis chaque colonne avec son **type** et ses règles.

## Analogie

Tracer les colonnes d'un cahier de comptes avant d'y écrire la première ligne.

## En pratique

```sql
CREATE TABLE client (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  ville TEXT
);
CREATE TABLE IF NOT EXISTS client (id INTEGER);  -- déjà là : rien ne se passe
```

## Pièges courants

- Croire que `CREATE TABLE` écrase l'ancienne table : il échoue si elle existe.
- Oublier les règles (`NOT NULL`, `PRIMARY KEY`) : les ajouter après coup est plus difficile.

## À retenir

- On donne à chaque colonne un nom et un type.
- `IF NOT EXISTS` évite l'erreur si la table est déjà là.
