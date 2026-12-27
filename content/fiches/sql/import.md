---
mot: IMPORT
titre: IMPORT
niveau: 1
voir_aussi: [CSV, EXPORT, DUMP]
docs:
  - titre: Documentation SQLite – Interface en ligne de commande
    url: https://www.sqlite.org/cli.html
defis:
  - affirmation: "Importer un fichier CSV écrase toujours les données existantes de la table."
    reponse: faux
    explication: "L'import ajoute des lignes ; il n'efface pas celles qui sont déjà là."
    phrase: "L'import ajoute des lignes, il n'écrase pas la table."
  - affirmation: "Un fichier CSV peut être chargé dans une table SQLite."
    reponse: vrai
    explication: "La commande `.import` de sqlite3 lit un CSV et l'insère dans une table."
    phrase: "`.import` charge un CSV dans une table SQLite."
---

## Définition

**Importer** charge dans la base des données venues d'un fichier, souvent un CSV. Avec SQLite, la commande `.import` de la ligne de commande lit le fichier et insère chaque ligne dans une table.

## Analogie

C'est recopier une liste papier dans un cahier : chaque ligne du papier devient une nouvelle ligne du cahier.

## En pratique

```text
sqlite3 boutique.db
.mode csv
.import clients.csv client
```

## Pièges courants

- Importer deux fois le même fichier : les lignes sont ajoutées en double si rien ne l'interdit.
- Oublier que la ligne d'en-tête du CSV devient une donnée si la table existe déjà (sauf option `--skip`).

## À retenir

- `.import` charge un CSV dans une table SQLite.
- Vérifier les doublons avant de relancer un import.
- L'import ajoute des lignes, il n'écrase pas la table.
