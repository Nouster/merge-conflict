---
mot: CLIENT
titre: CLIENT
niveau: 1
voir_aussi: [CONNEXION, DRIVER, SERVER]
docs:
  - titre: Documentation SQLite – Interface en ligne de commande
    url: https://www.sqlite.org/cli.html
defis:
  - affirmation: "Le client est toujours la base de données elle-même."
    reponse: faux
    explication: "Le client est le programme qui envoie les requêtes ; la base répond."
    phrase: "Le client envoie les requêtes et reçoit les résultats."
  - affirmation: "Une application Java peut être le client d'une base PostgreSQL."
    reponse: vrai
    explication: "Elle envoie ses requêtes SQL au serveur et reçoit les résultats."
    phrase: "Une application, DBeaver ou `sqlite3` sont des clients."
---

## Définition

Un **client** est le programme qui envoie des requêtes à une base et reçoit ses réponses. Ce peut être une application, un outil graphique ou la ligne de commande.

## Analogie

Au restaurant, le client passe commande et la cuisine prépare le plat. La cuisine ne sert que ce qui a été commandé.

## En pratique

```text
Application Java  --- requête SQL --->  Serveur PostgreSQL
                  <--- résultats -----
```

## Pièges courants

- Confondre le programme client avec la table `client`, qui contient des clients (au sens métier).
- Croire qu'un client a toujours besoin d'un serveur : avec SQLite, il ouvre directement le fichier.

## À retenir

- Le client envoie les requêtes et reçoit les résultats.
- Une application, DBeaver ou `sqlite3` sont des clients.
- Le serveur exécute les requêtes.
