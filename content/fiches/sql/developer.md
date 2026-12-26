---
mot: DEVELOPER
titre: DEVELOPER
niveau: 1
voir_aussi: [CLIENT, SOFTWARE, ORM]
docs:
  - titre: Documentation SQLite – Référence du langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "Un développeur qui utilise un ORM n'a jamais besoin de relire le SQL généré."
    reponse: faux
    explication: "L'ORM génère du SQL qui peut être lent ou inadapté ; il faut le relire et le tester."
    phrase: "Penser qu'un ORM dispense de connaître SQL : il génère des requêtes qu'il faut comprendre."
  - affirmation: "Un développeur doit tester ses requêtes sur une base de test avant la production."
    reponse: vrai
    explication: "Une requête mal écrite peut modifier ou effacer des données réelles."
    phrase: "Tester sur une base de test."
---

## Définition

Le **developer** (développeur) écrit le code des applications. En SQL, il conçoit les tables et écrit les requêtes qui lisent et modifient les données.

## Analogie

Un cuisinier qui écrit les recettes : il sait ce qui sort du four, même s'il confie la cuisson à un robot.

## En pratique

```sql
CREATE TABLE utilisateur (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL);
INSERT INTO utilisateur (email) VALUES ('ada@exemple.fr');

-- requête que le développeur écrit dans son code, puis teste ici
SELECT id, email FROM utilisateur WHERE email = 'ada@exemple.fr';
```

## Pièges courants

- Penser qu'un ORM dispense de connaître SQL : il génère des requêtes qu'il faut comprendre.
- Tester une requête directement sur la base de production.

## À retenir

- Le développeur écrit et teste ses requêtes.
- Tester sur une base de test.
- Relire le SQL produit par les outils.
