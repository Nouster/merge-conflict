---
mot: MARIADB
titre: MARIADB
niveau: 1
voir_aussi: [MYSQL, POSTGRES, ORACLE]
docs:
  - titre: Documentation MySQL (référence)
    url: https://dev.mysql.com/doc/refman/8.0/en/
defis:
  - affirmation: "MariaDB est une base propriétaire d'Oracle."
    reponse: faux
    explication: "MariaDB est un logiciel libre, issu d'un fork de MySQL."
    phrase: "MariaDB est un logiciel libre, issu d'une copie de MySQL."
  - affirmation: "MariaDB est issu d'une copie (fork) de MySQL."
    reponse: vrai
    explication: "Il a été créé à partir du code de MySQL, puis a divergé."
    phrase: "MariaDB est issu d'une copie (fork) de MySQL."
---

## Définition

**MariaDB** est une base de données libre née d'une copie (fork) de MySQL. Elle reste proche de MySQL dans sa syntaxe, mais les deux projets ont divergé sur certaines fonctionnalités.

## Analogie

Deux versions d'un même plan de maison, dessinées par deux équipes différentes : les pièces se ressemblent, mais certaines cloisons ont bougé.

## En pratique

```text
mariadb -u appli -p boutique
```

## Pièges courants

- Croire que tout le SQL de MySQL fonctionne à l'identique sur MariaDB : quelques fonctions ou types diffèrent.
- Confondre MariaDB et PostgreSQL : ce sont deux bases distinctes, même si le SQL de base se ressemble.

## À retenir

- MariaDB est un logiciel libre, issu d'une copie de MySQL.
- MariaDB est issu d'une copie (fork) de MySQL.
- Vérifier la version et la documentation de la base utilisée.
