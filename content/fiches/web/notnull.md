---
mot: NOTNULL
titre: "NOT NULL"
niveau: 2
voir_aussi: [VALID]
docs:
  - titre: "PostgreSQL – Contraintes"
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "`NOT NULL` refuse aussi une chaîne vide."
    reponse: faux
    explication: "Une chaîne vide est une valeur, sauf chez Oracle."
    phrase: "Croire que `NOT NULL` refuse `''` : une chaîne vide est une valeur, sauf chez Oracle."
  - affirmation: "Une insertion sans valeur pour une colonne `NOT NULL` peut réussir."
    reponse: vrai
    explication: "Si la colonne a une valeur par défaut."
    phrase: "Une valeur par défaut évite le rejet."
---

## Définition

**NOT NULL** est une **contrainte SQL** qui interdit l'absence de valeur dans une colonne : une insertion ou une mise à jour qui la laisserait vide est **rejetée**. Côté Java, l'annotation `@NotNull` joue ce rôle avant même la base.

## Analogie

La case « signature obligatoire » d'un formulaire : sans elle, il est renvoyé.

## En pratique

```sql
CREATE TABLE livre (
  titre TEXT NOT NULL,
  langue TEXT NOT NULL DEFAULT 'fr'
);
INSERT INTO livre (titre) VALUES ('Dune');   -- accepté, langue vaut 'fr'
```

## Pièges courants

- Croire que `NOT NULL` refuse `''` : une chaîne vide est une valeur, sauf chez Oracle.
- Ajouter `NOT NULL` à une table remplie sans valeur par défaut.

## À retenir

- `NOT NULL` oblige chaque ligne à avoir une valeur.
- Une valeur par défaut évite le rejet.
