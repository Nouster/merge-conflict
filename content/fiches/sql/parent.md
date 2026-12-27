---
mot: PARENT
titre: PARENT
niveau: 2
voir_aussi: [FOREIGN, ORPHELIN, CASCADE]
docs:
  - titre: Documentation PostgreSQL – Contraintes d'intégrité
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "Supprimer un parent efface toujours ses enfants automatiquement."
    reponse: faux
    explication: "Sans `ON DELETE CASCADE`, la base refuse la suppression."
    phrase: "Supprimer un parent référencé : sans `ON DELETE`, la base refuse la suppression."
  - affirmation: "`ON DELETE` décide du sort des enfants."
    reponse: vrai
    explication: "Il indique si les enfants sont supprimés, mis à NULL ou si la suppression est refusée."
    phrase: "`ON DELETE` décide du sort des enfants."
---

## Définition

Dans une clé étrangère, la **ligne parent** est celle qui est référencée, par exemple le rayon ; la **ligne enfant** porte la clé, comme le produit.

## Analogie

Un dossier de famille (le parent) et les fiches des enfants qui y renvoient.

## En pratique

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE rayon (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE produit (id INTEGER PRIMARY KEY, nom TEXT,
  rayon_id INTEGER REFERENCES rayon(id) ON DELETE CASCADE);
INSERT INTO rayon VALUES (1, 'Papeterie');
INSERT INTO produit VALUES (10, 'Stylo', 1);

DELETE FROM rayon WHERE id = 1;  -- supprime aussi le stylo
SELECT COUNT(*) FROM produit;    -- 0
```

## Pièges courants

- Supprimer un parent référencé : sans `ON DELETE`, la base refuse la suppression.
- Croire que `ON DELETE CASCADE` est toujours souhaitable : il efface les enfants sans prévenir.

## À retenir

- Le parent est référencé, l'enfant porte la clé.
- `ON DELETE` décide du sort des enfants.
