---
mot: SHARED
titre: SHARED (verrou partagé)
niveau: 3
voir_aussi: [LOCK, NOWAIT, QUEUE]
docs:
  - titre: Documentation MySQL – Lectures avec verrouillage
    url: https://dev.mysql.com/doc/refman/8.0/en/innodb-locking-reads.html
defis:
  - affirmation: "Un verrou partagé est un verrou exclusif : une seule transaction peut lire la ligne."
    reponse: faux
    explication: "Plusieurs transactions peuvent tenir un verrou partagé sur la même ligne."
    phrase: "Deux transactions qui prennent un verrou partagé sur une ligne puis veulent la modifier peuvent se bloquer mutuellement (deadlock)."
  - affirmation: "Deux transactions en verrou partagé peuvent se bloquer mutuellement."
    reponse: vrai
    explication: "Si chacune veut ensuite modifier la ligne, elles s'attendent l'une l'autre."
    phrase: "Deux transactions qui prennent un verrou partagé sur une ligne puis veulent la modifier peuvent se bloquer mutuellement (deadlock)."
---

## Définition

Un verrou **partagé** (`SHARED`, `FOR SHARE`) permet à plusieurs transactions de lire la même ligne, mais aucune ne peut la modifier tant qu'il est posé. Il s'oppose au verrou exclusif de `FOR UPDATE`.

## Analogie

Un document affiché au mur : plusieurs personnes le lisent en même temps, mais personne ne le corrige pendant ce temps.

## En pratique

```text
-- MySQL 5.7 : verrou partagé
SELECT * FROM compte WHERE id = 1 LOCK IN SHARE MODE;

-- MySQL 8.0 et PostgreSQL : même verrou, syntaxe FOR SHARE
SELECT * FROM compte WHERE id = 1 FOR SHARE;
```

## Pièges courants

- Deux transactions qui prennent un verrou partagé sur une ligne puis veulent la modifier peuvent se bloquer mutuellement (deadlock).
- `LOCK IN SHARE MODE` est l'ancienne syntaxe de MySQL ; `FOR SHARE` la remplace depuis MySQL 8.0.

## À retenir

- `SHARED` : lecture commune, pas de modification pendant le verrou.
- `FOR UPDATE` : verrou exclusif.
- Pour une mise à jour prévue, prendre `FOR UPDATE` directement.
