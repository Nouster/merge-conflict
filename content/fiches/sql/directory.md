---
mot: DIRECTORY
titre: DIRECTORY
niveau: 1
voir_aussi: ["SCHEMA", "DATABASE", "FILE"]
docs:
  - titre: "Documentation PostgreSQL – Disposition des fichiers"
    url: https://www.postgresql.org/docs/current/creating-cluster.html
defis:
  - affirmation: "Un schéma SQL et un dossier du système sont la même chose."
    reponse: faux
    explication: "Un schéma est un espace logique à l’intérieur d’une base."
    phrase: "Confondre le dossier système avec le schéma SQL, qui est un espace logique dans une base."
  - affirmation: "Le répertoire de données de PostgreSQL ne doit pas être modifié à la main."
    reponse: vrai
    explication: "Le serveur gère ses fichiers ; les modifier peut casser la base."
    phrase: "Un directory est un dossier sur disque."
---

## Définition

Un **directory** est un dossier du système de fichiers. Un serveur de base range ses données dans un répertoire dédié, nommé souvent `$PGDATA` pour PostgreSQL.

## Analogie

La réserve d’un magasin : on n’y touche pas soi-même, c’est le personnel du magasin qui range.

## En pratique

```text
$PGDATA
# exemple : le dossier qui contient les fichiers de données du serveur
```

## Pièges courants

- Confondre le dossier système avec le schéma SQL, qui est un espace logique dans une base.
- Déplacer ou supprimer des fichiers du répertoire de données à la main.

## À retenir

- Un directory est un dossier sur disque.
- Le serveur gère ce qu’il contient.
- Ne pas confondre dossier et schéma.
