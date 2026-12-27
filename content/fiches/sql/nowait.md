---
mot: NOWAIT
titre: NOWAIT (verrou sans attente)
niveau: 3
voir_aussi: [QUEUE, LOCK, SHARED]
docs:
  - titre: Documentation PostgreSQL – Verrous explicites
    url: https://www.postgresql.org/docs/current/explicit-locking.html
defis:
  - affirmation: "NOWAIT met la requête en file d'attente jusqu'à ce que la ligne soit libre."
    reponse: faux
    explication: "C'est l'inverse : la requête échoue tout de suite."
    phrase: "`NOWAIT` ne fait pas attendre : l'application doit attraper l'erreur et réessayer."
  - affirmation: "Sans NOWAIT ni SKIP LOCKED, la requête attend le verrou."
    reponse: vrai
    explication: "Sans lock_timeout, cette attente peut être longue."
    phrase: "Sans `NOWAIT` ni `SKIP LOCKED`, la requête attend le verrou : sans `lock_timeout`, l'attente peut être longue."
---

## Définition

L'option **`NOWAIT`** ajoutée à `FOR UPDATE` fait échouer la requête tout de suite si une ligne est déjà verrouillée, au lieu d'attendre. L'application reçoit alors une erreur qu'elle peut gérer.

## Analogie

Une porte fermée à clé : au lieu de rester devant, on repart et on revient plus tard.

## En pratique

```text
-- Session 1 : verrouille la ligne
BEGIN;
SELECT * FROM compte WHERE id = 1 FOR UPDATE;

-- Session 2 : échoue immédiatement
SELECT * FROM compte WHERE id = 1 FOR UPDATE NOWAIT;
-- ERROR: could not obtain lock on row in relation "compte"
```

## Pièges courants

- `NOWAIT` ne fait pas attendre : l'application doit attraper l'erreur et réessayer.
- Sans `NOWAIT` ni `SKIP LOCKED`, la requête attend le verrou : sans `lock_timeout`, l'attente peut être longue.

## À retenir

- `FOR UPDATE NOWAIT` : erreur immédiate si la ligne est verrouillée.
- `FOR UPDATE SKIP LOCKED` : les lignes verrouillées sont ignorées.
- Disponible sur PostgreSQL, Oracle et MySQL 8.
