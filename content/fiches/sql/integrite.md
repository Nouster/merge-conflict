---
mot: INTEGRITE
titre: Intégrité des données
niveau: 3
voir_aussi: [CONTRAINTE, TRANSACTION, ETRANGERE, ACID]
docs:
  - titre: Documentation PostgreSQL – Constraints
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "L'intégrité doit être garantie par la base elle-même."
    reponse: vrai
    explication: "Pas seulement par l'application."
    phrase: "Garantie par la base elle-même."
  - affirmation: "Désactiver les clés étrangères pour un import est une bonne simplification."
    reponse: faux
    explication: "On risque des données incohérentes."
    phrase: "Désactiver les clés étrangères pour « simplifier » un import."
---

## Définition

L'**intégrité** des données, c'est la garantie qu'elles restent **justes et cohérentes** : pas de commande sans client, pas de stock négatif, pas de doublon d'e-mail. Elle repose sur les **contraintes** (intégrité de domaine et d'entité), les **clés étrangères** (intégrité référentielle) et les **transactions** (pas d'état à moitié fait).

## Analogie

Un livre de comptes tenu par un expert-comptable : chaque écriture a sa contrepartie, les totaux tombent juste, et aucune page n'est arrachée.

## En pratique

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE client (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE);          -- entité
CREATE TABLE commande (
    id        INTEGER PRIMARY KEY,
    client_id INTEGER NOT NULL REFERENCES client(id),                            -- référentielle
    montant   REAL NOT NULL CHECK (montant > 0)                                  -- domaine
);
BEGIN;                                                                            -- transactionnelle
INSERT INTO client VALUES (1, 'ada@example.org');
INSERT INTO commande VALUES (10, 1, 49.9);
COMMIT;
SELECT count(*) FROM commande;
```

## Pièges courants

- Confier l'intégrité à la seule application.
- Désactiver les clés étrangères pour « simplifier » un import.
- Corriger les données à la main sans comprendre comment elles sont devenues incohérentes.

## À retenir

- Entité, domaine, référentielle, transactionnelle.
- Garantie par la base elle-même.
- Contraintes + clés étrangères + transactions.
