---
mot: COLLATE
titre: COLLATE
niveau: 3
voir_aussi: []
docs:
- titre: Documentation COLLATE
  url: https://www.sqlite.org/datatype3.html
defis:
- affirmation: La clause COLLATE peut changer l'ordre d'un tri.
  reponse: vrai
  explication: La règle de tri change l'ordre.
  phrase: La règle de tri change l'ordre.
- affirmation: Avec NOCASE, SQLite ignore la casse de toutes les lettres accentuées.
  reponse: faux
  explication: SQLite ne replie que la casse ASCII.
  phrase: 'Croire que NOCASE gère les accents : SQLite ne replie que la casse ASCII.'
---

## Définition

Clause qui **choisit les règles de comparaison et de tri d'un texte**. Elle gère casse et accents selon la langue.

## Analogie

Deux dictionnaires qui classent les mêmes mots avec des règles différentes.

## En pratique

```sql
CREATE TABLE u (nom TEXT);
INSERT INTO u VALUES ('bob'), ('Ada');
SELECT nom FROM u ORDER BY nom COLLATE NOCASE;  -- ignore la casse
```

## Pièges courants

- Croire que NOCASE gère les accents : SQLite ne replie que la casse ASCII.
- Ignorer les règles par défaut : le tri peut différer d'un serveur à l'autre.

## À retenir

- La règle de tri change l'ordre.
- Elle peut s'appliquer à une colonne ou une requête.
