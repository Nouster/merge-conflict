---
mot: EMBARQUEE
titre: Base embarquée
niveau: 3
voir_aussi: [CONTAINERS, PROFIL, FAKE]
docs:
  - titre: H2 Database – Fonctionnalités
    url: https://www.h2database.com/html/features.html
defis:
  - affirmation: "Une base embarquée se comporte exactement comme PostgreSQL."
    reponse: faux
    explication: "Son SQL diffère parfois."
    phrase: "Le SQL d'une base embarquée diffère parfois de la vraie base."
  - affirmation: "Une base embarquée tourne dans la même JVM que les tests."
    reponse: vrai
    explication: "Sans serveur à part."
    phrase: "Une base embarquée tourne dans la JVM des tests."
---

## Définition

Une base **embarquée** (H2, HSQLDB) tourne **dans la JVM** des tests, souvent **en mémoire**. Elle démarre vite, mais son SQL **diffère** parfois de la base de production : un test peut passer en H2 et la requête échouer en vrai.

## Analogie

Un simulateur de vol : pratique et rapide, mais ce n'est pas tout à fait l'avion.

## En pratique

```sql
-- Requête qui marche en PostgreSQL ; une base embarquée peut ne pas connaître toutes ses fonctions.
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO client VALUES (1, 'Ada');
SELECT nom FROM client WHERE id = 1;
```

## Pièges courants

- Croire qu'un test vert sur base embarquée garantit la même chose en production.
- Utiliser des fonctions SQL propres à la base de production sans les tester sur elle.

## À retenir

- Le SQL d'une base embarquée diffère parfois de la vraie base.
- Une base embarquée tourne dans la JVM des tests.
