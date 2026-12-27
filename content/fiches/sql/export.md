---
mot: EXPORT
titre: EXPORT
niveau: 1
voir_aussi: [DUMP, IMPORT, CSV]
docs:
  - titre: Documentation SQLite – shell en ligne de commande
    url: https://www.sqlite.org/cli.html
defis:
  - affirmation: "Un export modifie les données de la base."
    reponse: faux
    explication: "Un export lit les données et les copie dans un fichier."
    phrase: "Un export copie les données sans modifier la base."
  - affirmation: "Un export copie les données vers un fichier, la base reste inchangée."
    reponse: vrai
    explication: "La lecture ne change rien aux lignes."
    phrase: "Un export copie les données vers un fichier, la base reste inchangée."
---

## Définition

**Exporter** consiste à sortir des données de la base vers un fichier, souvent au format CSV, pour les partager ou les archiver. La base elle-même n'est pas modifiée.

## Analogie

Photocopier une liste de clients pour la donner à un partenaire : l'original reste dans le classeur.

## En pratique

```text
sqlite3 boutique.db
.mode csv
.output clients.csv
SELECT id, nom FROM client;
.output stdout
```

## Pièges courants

- Exporter sans filtre et partager des données personnelles par erreur.
- Confondre export et sauvegarde complète : un export ne contient pas forcément la structure.

## À retenir

- Un export copie les données sans modifier la base.
- Un export copie les données vers un fichier, la base reste inchangée.
- Filtrer avant d'exporter, pour ne pas partager trop de données.
