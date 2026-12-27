---
mot: SYSTEM
titre: SYSTEM (réglage global)
niveau: 3
voir_aussi: [SET, SPILL, ROLE]
docs:
  - titre: Documentation PostgreSQL – ALTER SYSTEM
    url: https://www.postgresql.org/docs/current/sql-altersystem.html
defis:
  - affirmation: "Un rechargement de configuration suffit toujours à appliquer un réglage."
    reponse: faux
    explication: "Certains réglages, comme shared_buffers, exigent un redémarrage."
    phrase: "Certains réglages exigent un redémarrage : le rechargement ne suffit pas (par exemple `shared_buffers`)."
  - affirmation: "Pour annuler un réglage posé avec ALTER SYSTEM, on utilise ALTER SYSTEM RESET."
    reponse: vrai
    explication: "Cela retire le réglage du fichier postgresql.auto.conf."
    phrase: "Pour annuler, utiliser `ALTER SYSTEM RESET work_mem` plutôt que d'éditer les fichiers à la main."
---

## Définition

`ALTER SYSTEM` écrit un réglage dans le fichier `postgresql.auto.conf`, qui vaut pour toutes les sessions après rechargement. `SET` ne change que la session en cours.

## Analogie

Modifier le réglage du thermostat de tout l'immeuble, plutôt que celui de son propre bureau.

## En pratique

```text
-- PostgreSQL : réglage global, écrit dans postgresql.auto.conf
ALTER SYSTEM SET work_mem = '64MB';
SELECT pg_reload_conf();  -- pris en compte sans redémarrer
```

## Pièges courants

- Pour annuler, utiliser `ALTER SYSTEM RESET work_mem` plutôt que d'éditer les fichiers à la main.
- Certains réglages exigent un redémarrage : le rechargement ne suffit pas (par exemple `shared_buffers`).

## À retenir

- `ALTER SYSTEM SET` : réglage global, conservé après redémarrage.
- `SET` : session seulement.
- `pg_reload_conf()` recharge la configuration sans redémarrer.
