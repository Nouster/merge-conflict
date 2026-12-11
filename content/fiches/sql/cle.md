---
mot: CLE
titre: Clé primaire
niveau: 1
voir_aussi: [ETRANGERE, INDEX, TABLE, LIGNE]
docs:
  - titre: Documentation PostgreSQL – Constraints
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "Un e-mail fait une bonne clé primaire."
    reponse: faux
    explication: "Il peut changer ; on préfère un identifiant technique stable."
    phrase: "Utiliser une donnée qui peut changer (e-mail, numéro de téléphone) comme clé primaire."
  - affirmation: "Une clé primaire est unique et jamais `NULL`."
    reponse: vrai
    explication: "C'est ce qui identifie la ligne."
    phrase: "Unique, jamais `NULL`."
---

## Définition

Une **clé primaire** identifie chaque ligne de façon **unique** et ne peut pas être `NULL`. Souvent, c'est un identifiant technique (`id`) généré par la base. La base crée automatiquement un index dessus, et les clés étrangères des autres tables pointent vers elle.

## Analogie

Le numéro de sécurité sociale : deux personnes peuvent avoir le même nom, jamais le même numéro.

## En pratique

```sql
CREATE TABLE commande (
    id         INTEGER PRIMARY KEY,           -- clé technique, générée
    reference  TEXT NOT NULL UNIQUE,          -- clé « métier », unique aussi
    montant    REAL NOT NULL
);
INSERT INTO commande (reference, montant) VALUES ('CMD-001', 42.0);
SELECT id, reference FROM commande;           -- id = 1, attribué par la base
```

## Pièges courants

- Utiliser une donnée qui peut changer (e-mail, numéro de téléphone) comme clé primaire.
- Laisser une table sans clé primaire.
- Réutiliser l'identifiant d'une ligne supprimée.

## À retenir

- Unique, jamais `NULL`.
- De préférence un identifiant technique stable.
- Les clés étrangères pointent vers elle.
