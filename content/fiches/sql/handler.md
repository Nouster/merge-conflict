---
mot: HANDLER
titre: HANDLER (gestionnaire d'exception)
niveau: 3
voir_aussi: [PROCEDURE, ROUTINE, RAISERROR]
docs:
  - titre: Documentation MySQL – DECLARE HANDLER
    url: https://dev.mysql.com/doc/refman/8.0/en/declare-handler.html
defis:
  - affirmation: "En PostgreSQL, on déclare un HANDLER exactement comme en MySQL."
    reponse: faux
    explication: "PostgreSQL utilise un bloc EXCEPTION dans PL/pgSQL."
    phrase: "Ce mécanisme est propre à MySQL et MariaDB : PostgreSQL utilise un bloc `EXCEPTION`."
  - affirmation: "CONTINUE avale l'erreur : la routine poursuit son exécution."
    reponse: vrai
    explication: "Sans contrôle après, la routine peut travailler avec des données incomplètes."
    phrase: "`CONTINUE` avale l'erreur : sans contrôle après, la routine poursuit avec des données incomplètes."
---

## Définition

Un **handler** (gestionnaire) indique à une routine stockée quoi faire quand une condition survient, par exemple « plus aucune ligne » (`NOT FOUND`). `CONTINUE` poursuit l'exécution, `EXIT` la termine.

## Analogie

Une consigne écrite sur le tableau de bord : « si le voyant s'allume, continuer la route », ou « s'arrêter sur la bande d'arrêt d'urgence ».

## En pratique

```text
-- MySQL : boucle qui s'arrête quand le curseur n'a plus de ligne
DECLARE fini INT DEFAULT 0;
DECLARE CONTINUE HANDLER FOR NOT FOUND SET fini = 1;
```

## Pièges courants

- `CONTINUE` avale l'erreur : sans contrôle après, la routine poursuit avec des données incomplètes.
- Ce mécanisme est propre à MySQL et MariaDB : PostgreSQL utilise un bloc `EXCEPTION`.

## À retenir

- `DECLARE CONTINUE HANDLER FOR NOT FOUND` : la fin d'un curseur ne stoppe pas la routine.
- `EXIT` quitte le bloc où le handler est déclaré.
- Tester la condition explicitement après une lecture importante.
