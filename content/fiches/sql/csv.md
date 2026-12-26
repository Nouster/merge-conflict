---
mot: CSV
titre: CSV
niveau: 1
voir_aussi: [IMPORT, EXPORT, COPY]
docs:
  - titre: Documentation SQLite – Interface en ligne de commande
    url: https://www.sqlite.org/cli.html
defis:
  - affirmation: "Dans un fichier CSV, une valeur qui contient une virgule doit être mise entre guillemets."
    reponse: vrai
    explication: "Sinon la virgule est prise pour un séparateur et la ligne est mal découpée."
    phrase: "Oublier les guillemets autour d'une valeur qui contient une virgule : la ligne est coupée en deux colonnes."
  - affirmation: "Un CSV peut utiliser la virgule décimale française (3,5) sans risque."
    reponse: faux
    explication: "La virgule sert déjà de séparateur de colonnes : on utilise le point."
    phrase: "Mettre une virgule décimale française : elle casse la découpe des colonnes."
---

## Définition

Le **CSV** est un format texte où chaque ligne est un enregistrement et où les valeurs sont **séparées par des virgules**. Il n'est pas défini par le standard SQL, mais presque tous les SGBD savent l'importer et l'exporter.

## Analogie

Une liste de courses écrite sur un papier, un article par ligne, avec une virgule entre chaque information.

## En pratique

```text
id,nom,ville
1,Ada,Lyon
2,"Dupont, Jean",Paris
```

Avec l'outil `sqlite3`, on l'importe par `.mode csv` puis `.import clients.csv client`.

## Pièges courants

- Oublier les guillemets autour d'une valeur qui contient une virgule : la ligne est coupée en deux colonnes.
- Mettre une virgule décimale française : elle casse la découpe des colonnes.

## À retenir

- Une ligne par enregistrement, des virgules entre les valeurs.
- Guillemets autour des valeurs qui contiennent une virgule.
- Utiliser le point comme séparateur décimal.
