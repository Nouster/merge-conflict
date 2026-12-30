---
mot: CONCURRENCY
titre: CONCURRENCY
niveau: 3
voir_aussi: ["LOCK", "COMMIT", "ROLLBACK"]
docs:
  - titre: "Documentation PostgreSQL – Contrôle de concurrence (MVCC)"
    url: https://www.postgresql.org/docs/current/mvcc.html
defis:
  - affirmation: "Deux transactions qui lisent puis écrivent le même compte ne peuvent jamais se gêner."
    reponse: faux
    explication: "Lire puis écrire en deux temps peut perdre une mise à jour sans contrôle."
    phrase: "Lire puis écrire en deux temps peut perdre une mise à jour."
  - affirmation: "Sans contrôle, deux mises à jour simultanées peuvent s'écraser."
    reponse: vrai
    explication: "C'est le problème que la concurrence doit résoudre : verrous, MVCC, niveaux d'isolation."
    phrase: "Plusieurs transactions en même temps doivent être contrôlées."
---

## Définition

**La concurrence** désigne le fait que **plusieurs transactions s'exécutent en même temps** sur les mêmes données. La base doit empêcher qu'elles se gênent, avec des verrous ou un mécanisme de versions (MVCC dans PostgreSQL).

## Analogie

Deux personnes qui éditent le même document partagé : sans règle, la dernière sauvegarde efface le travail de l'autre.

## En pratique

```text
Session A : lit le solde (100), prépare 100 - 10 = 90
Session B : lit le solde (100), prépare 100 + 10 = 110
Session A : écrit 90
Session B : écrit 110   -- le retrait de A est perdu
```

## Pièges courants

- Croire que la concurrence ne concerne que les gros sites : deux clics simultanés suffisent.
- Lire une valeur puis l'écrire en deux requêtes séparées : une mise à jour peut être perdue.

## À retenir

- Lire puis écrire en deux temps peut perdre une mise à jour.
- Plusieurs transactions en même temps doivent être contrôlées.
- Plusieurs transactions en même temps.
- Verrous et MVCC contrôlent les conflits.
