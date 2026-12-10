---
mot: ISOLATION
titre: Isolation
niveau: 3
voir_aussi: [ACID, NIVEAU, FANTOME, VERROU]
docs:
  - titre: Documentation PostgreSQL – Niveaux d'isolation
    url: https://www.postgresql.org/docs/current/transaction-iso.html
defis:
  - affirmation: "L'isolation garantit que deux transactions ne s'exécutent jamais en même temps."
    reponse: faux
    explication: "Elles peuvent tourner en même temps ; l'isolation règle ce qu'elles voient."
    phrase: "L'isolation règle ce que les transactions simultanées voient les unes des autres."
  - affirmation: "SQLite n'autorise qu'un écrivain à la fois, ce qui le rend très isolé."
    reponse: vrai
    explication: "Ses transactions sont sérialisables."
    phrase: "Les transactions de SQLite sont sérialisables."
---

## Définition

L'**isolation** est le « I » d'ACID : des transactions qui tournent **en même temps** ne voient pas le **travail à moitié fait** des autres. Son degré dépend du **niveau d'isolation** choisi.

## Analogie

Des cabines d'essayage : chacun se change en même temps que les autres, sans être vu.

## En pratique

```sql
CREATE TABLE compte (id INTEGER PRIMARY KEY, solde REAL);
INSERT INTO compte VALUES (1, 100);
BEGIN IMMEDIATE;   -- SQLite : réserve tout de suite le droit d'écrire
UPDATE compte SET solde = solde - 10 WHERE id = 1;
COMMIT;
```

## Pièges courants

- Croire que l'isolation empêche toute exécution simultanée.
- Ignorer le niveau d'isolation par défaut de sa base.

## À retenir

- L'isolation règle ce que les transactions simultanées voient les unes des autres.
- Les transactions de SQLite sont sérialisables.
