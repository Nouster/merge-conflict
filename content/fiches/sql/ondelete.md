---
mot: ONDELETE
titre: ON DELETE
niveau: 1
voir_aussi: []
docs:
- titre: Documentation ON DELETE
  url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
- affirmation: Avec ON DELETE CASCADE, supprimer un parent supprime ses lignes filles.
  reponse: vrai
  explication: La clause se pose sur la clé étrangère.
  phrase: La clause se pose sur la clé étrangère.
- affirmation: SET NULL fonctionne sans souci sur une colonne déclarée NOT NULL.
  reponse: faux
  explication: Une seule suppression peut effacer beaucoup de données.
  phrase: 'Mettre CASCADE partout : une seule suppression peut effacer beaucoup de données.'
---

## Définition

Clause qui dit **quoi faire des lignes filles quand la ligne parente disparaît**. Elle évite les références orphelines.

## Analogie

La fermeture d'un dossier : on détruit aussi ses pièces, ou on les détache.

## En pratique

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE client (id INTEGER PRIMARY KEY);
CREATE TABLE commande (
  id INTEGER PRIMARY KEY,
  client_id INTEGER REFERENCES client(id) ON DELETE CASCADE -- suit le parent
);
```

## Pièges courants

- Mettre CASCADE partout : une seule suppression peut effacer beaucoup de données.
- Choisir SET NULL sur une colonne NOT NULL : la suppression échouera.

## À retenir

- La clause se pose sur la clé étrangère.
- CASCADE efface aussi les lignes filles.
