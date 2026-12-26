---
mot: WORKBENCH
titre: WORKBENCH
niveau: 1
voir_aussi: ["MYSQL", "CLIENT", "DBMS"]
docs:
  - titre: "Documentation MySQL Workbench"
    url: https://dev.mysql.com/doc/workbench/en/
defis:
  - affirmation: "MySQL Workbench est le SGBD qui stocke les données."
    reponse: faux
    explication: "Workbench est un client ; le SGBD est MySQL."
    phrase: "Confondre Workbench et le SGBD : Workbench se connecte au serveur MySQL."
  - affirmation: "MySQL Workbench est l’outil graphique officiel de MySQL."
    reponse: vrai
    explication: "Il sert à écrire des requêtes et voir le schéma."
    phrase: "Workbench est un client graphique."
---

## Définition

**MySQL Workbench** est l’outil graphique officiel de MySQL : on y écrit des requêtes, on parcourt les tables et on crée des schémas. Ce n’est pas le serveur, qui reste MySQL.

## Analogie

Un tableau de bord de voiture : il affiche et commande, mais le moteur est ailleurs.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO client VALUES (1, 'Ada');

-- Le résultat s’affiche dans un onglet de Workbench
SELECT COUNT(*) FROM client;
```

## Pièges courants

- Confondre Workbench et le SGBD : Workbench se connecte au serveur MySQL.
- Croire que les outils tiers comme DBeaver ou DataGrip sont officiels MySQL : ils ne le sont pas.

## À retenir

- Workbench est un client graphique.
- Le serveur reste MySQL.
- Il sert à écrire et explorer.
