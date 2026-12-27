---
mot: SERIAL
titre: SERIAL
niveau: 1
voir_aussi: [AUTOINCREMENT, PRIMAIRE, TYPE]
docs:
  - titre: Documentation PostgreSQL – types numériques
    url: https://www.postgresql.org/docs/current/datatype-numeric.html
defis:
  - affirmation: "Les numéros SERIAL sont réutilisés après un DELETE."
    reponse: faux
    explication: "La séquence avance sans revenir en arrière ; les numéros supprimés ne reviennent pas."
    phrase: "Un numéro SERIAL supprimé n'est pas réutilisé."
  - affirmation: "SERIAL crée une séquence qui numérote les nouvelles lignes."
    reponse: vrai
    explication: "Chaque insertion prend le numéro suivant."
    phrase: "SERIAL numérote automatiquement les nouvelles lignes."
---

## Définition

**`SERIAL`** est un type PostgreSQL qui numérote automatiquement les nouvelles lignes, en s'appuyant sur une séquence. C'est pratique pour une clé primaire sans valeur à fournir.

## Analogie

Un distributeur de tickets numérotés : chaque personne qui arrive prend le numéro suivant, même si une autre est déjà partie.

## En pratique

```text
CREATE TABLE client (id SERIAL PRIMARY KEY, nom TEXT NOT NULL);
INSERT INTO client (nom) VALUES ('Ada');   -- id 1, attribué automatiquement
```

## Pièges courants

- Croire que SERIAL existe partout : SQLite utilise `INTEGER PRIMARY KEY`, MySQL `AUTO_INCREMENT`.
- Attendre une suite sans trou : une insertion échouée consomme quand même un numéro.

## À retenir

- Un numéro SERIAL supprimé n'est pas réutilisé.
- SERIAL numérote automatiquement les nouvelles lignes.
- Une insertion échouée consomme quand même un numéro.
