---
mot: SEARCH
titre: SEARCH
niveau: 1
voir_aussi: [INDEX, BTREE, WHERE]
docs:
  - titre: Documentation SQLite – EXPLAIN QUERY PLAN
    url: https://www.sqlite.org/eqp.html
defis:
  - affirmation: "Un `WHERE` sur une colonne indexée est toujours lent."
    reponse: faux
    explication: "C'est l'absence d'index qui ralentit : avec un index, la base cherche directement les lignes."
    phrase: "Croire qu'un index sert à tout : un `LIKE '%x%'` le contourne."
  - affirmation: "Sans index, la base peut être obligée de lire toute la table pour trouver les lignes."
    reponse: vrai
    explication: "C'est un parcours complet, appelé SCAN dans SQLite."
    phrase: "`SEARCH` : la base utilise un index ; `SCAN` : elle lit tout."
---

## Définition

**Search** (chercher) désigne la recherche de lignes avec `WHERE`. Un **index** permet à la base de trouver directement les lignes, sans tout lire.

## Analogie

Chercher un mot dans un dictionnaire : on va direct à la lettre, au lieu de lire la page de garde à la dernière.

## En pratique

```sql
CREATE TABLE produit (id INTEGER PRIMARY KEY, nom TEXT, categorie TEXT);
CREATE INDEX idx_categorie ON produit (categorie);
INSERT INTO produit (nom, categorie) VALUES ('Clavier', 'Info'), ('Lampe', 'Maison');

SELECT nom FROM produit WHERE categorie = 'Info';
```

## Pièges courants

- Croire qu'un index sert à tout : un `LIKE '%x%'` le contourne.
- Ne pas vérifier le plan : dans SQLite, `EXPLAIN QUERY PLAN` affiche `SEARCH` (index) ou `SCAN` (lecture complète).

## À retenir

- Un index accélère la recherche.
- `SEARCH` : la base utilise un index ; `SCAN` : elle lit tout.
- Mesurer avec le plan d'exécution.
