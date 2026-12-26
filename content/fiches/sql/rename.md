---
mot: RENAME
titre: RENAME
niveau: 1
voir_aussi: [ALTER, TABLE, DROP]
docs:
  - titre: Documentation PostgreSQL – ALTER TABLE
    url: https://www.postgresql.org/docs/current/sql-altertable.html
defis:
  - affirmation: "Renommer une table supprime son contenu."
    reponse: faux
    explication: "ALTER TABLE ... RENAME TO change seulement le nom ; les lignes restent."
    phrase: "Renommer une table ne supprime pas ses lignes."
  - affirmation: "ALTER TABLE ... RENAME TO change le nom sans toucher aux lignes."
    reponse: vrai
    explication: "Seule la structure change, pas les données."
    phrase: "ALTER TABLE ... RENAME TO change le nom sans toucher aux lignes."
---

## Définition

**`RENAME`** change le nom d'une table ou d'une colonne, avec `ALTER TABLE … RENAME TO` ou `ALTER TABLE … RENAME COLUMN … TO`. Les données ne sont pas modifiées.

## Analogie

Changer l'étiquette d'un classeur : le contenu reste le même, mais ceux qui cherchaient l'ancien nom doivent utiliser le nouveau.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO client (nom) VALUES ('Ada');

ALTER TABLE client RENAME TO clients;
ALTER TABLE clients RENAME COLUMN nom TO nom_complet;

SELECT nom_complet FROM clients;
```

## Pièges courants

- Renommer sans prévenir : les requêtes et applications qui utilisent l'ancien nom échouent.
- Oublier les vues et index qui dépendent de la table renommée.

## À retenir

- Renommer une table ne supprime pas ses lignes.
- ALTER TABLE ... RENAME TO change le nom sans toucher aux lignes.
- Un nom changé casse le code qui utilise l'ancien.
