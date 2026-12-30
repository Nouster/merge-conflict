---
mot: SEEDING
titre: Seeding
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Seeding
  url: https://www.prisma.io/docs/orm/prisma-migrate/workflows/seeding
defis:
- affirmation: Le seeding remplit une base avec des données de départ.
  reponse: vrai
  explication: Les données de départ sont versionnées.
  phrase: Les données de départ sont versionnées.
- affirmation: Le seeding consiste à sauvegarder la base de production chaque nuit.
  reponse: faux
  explication: Rendre le script rejouable.
  phrase: 'Insérer sans contrôle à chaque lancement : rendre le script rejouable.'
---

## Définition

**Remplissage initial d'une base** avec des données de référence ou d'essai. Chacun démarre ainsi avec le même état.

## Analogie

Meubler un appartement témoin avant les visites.

## En pratique

```sql
CREATE TABLE role (nom TEXT PRIMARY KEY);
INSERT OR IGNORE INTO role VALUES ('admin'), ('lecteur'); -- rejouable
SELECT * FROM role;
```

## Pièges courants

- Insérer sans contrôle à chaque lancement : rendre le script rejouable.
- Copier des données réelles de production : utiliser des données fictives.

## À retenir

- Les données de départ sont versionnées.
- Un script de départ doit pouvoir être rejoué.
