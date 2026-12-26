---
mot: SERVER
titre: SERVER
niveau: 1
voir_aussi: [CLIENT, HOST, INSTANCE]
docs:
  - titre: Documentation SQLite – Quand utiliser SQLite
    url: https://www.sqlite.org/whentouse.html
defis:
  - affirmation: "SQLite fonctionne comme un serveur qui attend les connexions sur un port."
    reponse: faux
    explication: "SQLite est une bibliothèque : la base est un fichier lu directement par l'application, sans processus serveur."
    phrase: "Croire que SQLite est un serveur : il tourne dans le processus de l'application, à partir d'un fichier `.db`."
  - affirmation: "Un serveur de base de données reçoit les requêtes des clients et garde les données."
    reponse: vrai
    explication: "C'est son rôle : il exécute les requêtes et gère le stockage."
    phrase: "Le serveur reçoit et exécute les requêtes."
---

## Définition

Un **serveur** de base de données est un programme qui attend les demandes des **clients**, exécute les requêtes et garde les données sur disque.

## Analogie

Un guichet de bibliothèque : on fait la demande au guichet, et c'est le personnel du fond qui va chercher le livre dans les rayons.

## En pratique

```text
Client (application, psql)  --requête-->  Serveur (PostgreSQL)  -->  fichiers sur disque
```

## Pièges courants

- Croire que SQLite est un serveur : il tourne dans le processus de l'application, à partir d'un fichier `.db`.
- Exposer le port d'un serveur sur Internet sans restriction ni mot de passe fort.

## À retenir

- Le serveur reçoit et exécute les requêtes.
- Les clients se connectent à lui.
- SQLite n'a pas de serveur.
