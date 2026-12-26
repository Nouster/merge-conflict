---
mot: ENGINE
titre: ENGINE
niveau: 1
voir_aussi: ["TRANSACTION", "INDEX", "MYSQL"]
docs:
  - titre: "Documentation MySQL – Moteurs de stockage"
    url: https://dev.mysql.com/doc/refman/8.0/en/storage-engines.html
defis:
  - affirmation: "Le moteur de stockage est l’interface graphique qu’on utilise pour écrire les requêtes."
    reponse: faux
    explication: "Le moteur range et relit les données."
    phrase: "Confondre le moteur de stockage avec le SGBD entier : le SGBD contient le moteur."
  - affirmation: "Dans MySQL, le moteur se choisit table par table."
    reponse: vrai
    explication: "Par exemple avec ENGINE=InnoDB dans CREATE TABLE."
    phrase: "Le moteur range et relit les données."
---

## Définition

Un **moteur de stockage** est le composant qui range réellement les données et gère les index et les transactions. Dans MySQL, `InnoDB` est le moteur par défaut, qui gère les transactions.

## Analogie

Le moteur d’une voiture : on ne le voit pas dans le tableau de bord, mais il fait avancer la voiture.

## En pratique

```text
CREATE TABLE client (
  id INT PRIMARY KEY,
  nom VARCHAR(100)
) ENGINE=InnoDB;
```

## Pièges courants

- Confondre le moteur de stockage avec le SGBD entier : le SGBD contient le moteur.
- Choisir un moteur sans transactions (comme MyISAM) pour des données qui doivent rester cohérentes.

## À retenir

- Le moteur range et relit les données.
- Dans MySQL, il se choisit par table.
- InnoDB gère les transactions.
