---
mot: PGADMIN
titre: PGADMIN
niveau: 1
voir_aussi: [POSTGRES, DBEAVER, ADMIN]
docs:
  - titre: Site officiel de pgAdmin
    url: https://www.pgadmin.org/
defis:
  - affirmation: "pgAdmin sert à administrer MySQL."
    reponse: faux
    explication: "pgAdmin est conçu pour PostgreSQL uniquement."
    phrase: "pgAdmin est l'outil officiel de PostgreSQL."
  - affirmation: "pgAdmin permet d'écrire et d'exécuter des requêtes sur PostgreSQL."
    reponse: vrai
    explication: "Son éditeur de requêtes lance le SQL sur le serveur."
    phrase: "Il sert à administrer et à interroger."
---

## Définition

**pgAdmin** est l'interface graphique officielle pour administrer PostgreSQL : parcourir les bases, écrire et lancer des requêtes, gérer les rôles et les droits.

## Analogie

C'est le tableau de bord d'une voiture : il affiche l'état du moteur et permet d'agir dessus sans ouvrir le capot.

## En pratique

```text
Serveurs > clic droit > Create > Server (hôte, port, base, identifiants)
Outil de requête : écrire un SELECT, puis appuyer sur F5 pour l'exécuter
```

## Pièges courants

- Croire que pgAdmin fonctionne avec SQLite : il ne parle que PostgreSQL.
- Modifier des données en production sans sauvegarde, sous prétexte que l'interface est simple.

## À retenir

- pgAdmin est l'outil officiel de PostgreSQL.
- Il sert à administrer et à interroger.
- Vérifier la base ciblée avant toute modification.
