---
mot: DATAGRIP
titre: DATAGRIP
niveau: 1
voir_aussi: [CONNEXION, DRIVER, DBEAVER]
docs:
  - titre: Site officiel de DataGrip
    url: https://www.jetbrains.com/datagrip/
defis:
  - affirmation: "DataGrip est un moteur de base de données."
    reponse: faux
    explication: "DataGrip est un éditeur : il se connecte à une base, il ne stocke rien."
    phrase: "DataGrip est un éditeur : il ne stocke aucune donnée."
  - affirmation: "DataGrip peut se connecter à PostgreSQL, MySQL ou SQLite."
    reponse: vrai
    explication: "Il utilise un pilote (driver) pour chaque base."
    phrase: "DataGrip se connecte à PostgreSQL, MySQL et SQLite, entre autres."
---

## Définition

**DataGrip** est un éditeur de bases de données vendu par JetBrains. Il permet d'écrire des requêtes, de parcourir les tables et de gérer les connexions, avec une aide à l'écriture du SQL.

## Analogie

Un tableau de bord de voiture : il ne roule pas, il vous montre ce que fait le moteur et vous permet d'agir dessus.

## En pratique

```text
Connexion PostgreSQL
Hôte : localhost   Port : 5432
Base : boutique    Utilisateur : ada
```

## Pièges courants

- Confondre l'outil et la base : si DataGrip se ferme, les données restent intactes.
- Croire qu'il faut un outil dédié pour exécuter du SQL : `psql` ou `sqlite3` suffisent.

## À retenir

- DataGrip est un éditeur : il ne stocke aucune donnée.
- DataGrip se connecte à PostgreSQL, MySQL et SQLite, entre autres.
- Il utilise un pilote (driver) pour chaque base.
