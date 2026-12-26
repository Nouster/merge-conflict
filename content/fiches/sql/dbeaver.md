---
mot: DBEAVER
titre: DBEAVER
niveau: 1
voir_aussi: [CLIENT, CONNEXION, PGADMIN]
docs:
  - titre: Site officiel de DBeaver
    url: https://dbeaver.io/
defis:
  - affirmation: "DBeaver est un serveur de base de données."
    reponse: faux
    explication: "DBeaver est un client graphique : la base reste sur son serveur ou dans son fichier."
    phrase: "DBeaver est un client graphique."
  - affirmation: "DBeaver peut ouvrir une base SQLite stockée dans un fichier."
    reponse: vrai
    explication: "Il se connecte au fichier .db comme à n'importe quelle source."
    phrase: "Il gère plusieurs moteurs (PostgreSQL, MySQL, SQLite)."
---

## Définition

**DBeaver** est un outil graphique, libre dans sa version Community, pour explorer, interroger et modifier des bases de données. Il sait parler à plusieurs moteurs, dont PostgreSQL, MySQL et SQLite.

## Analogie

C'est un tableur qui se branche directement sur une base : on voit les tables, on tape une requête et on lit le résultat sous forme de grille.

## En pratique

```text
Base de données > Nouvelle connexion > SQLite > choisir boutique.db
Menu SQL Editor > Nouveau script SQL > écrire un SELECT puis l'exécuter
```

## Pièges courants

- Croire que DBeaver contient la base : il n'en est que le client.
- Garder une connexion vers la base de production en croyant travailler sur une copie de test.

## À retenir

- DBeaver est un client graphique.
- Il gère plusieurs moteurs (PostgreSQL, MySQL, SQLite).
- Vérifier vers quelle base pointe la connexion avant de modifier des données.
