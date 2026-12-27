---
mot: CSV
titre: CSV (csvdecode)
niveau: 2
voir_aussi: [ZIPMAP, SET]
docs:
  - titre: Documentation de Terraform – csvdecode
    url: https://developer.hashicorp.com/terraform/language/functions/csvdecode
defis:
  - affirmation: "csvdecode lit les nombres d'un CSV comme des nombres."
    reponse: faux
    explication: "Toutes les valeurs sont des chaînes."
    phrase: "Oublier la conversion : chaque valeur lue est une chaîne."
  - affirmation: "La première ligne du CSV sert d'en-tête pour csvdecode."
    reponse: vrai
    explication: "Elle nomme les attributs de chaque objet."
    phrase: "L'en-tête donne le nom des attributs."
---

## Définition

Le **CSV** est un format de texte où **les valeurs sont séparées par des virgules**. `csvdecode` le transforme en une liste d'objets, un par ligne.

## Analogie

Un tableau recopié ligne par ligne, avec une virgule entre les colonnes.

## En pratique

```hcl
locals {
  users = csvdecode(file("users.csv"))
  noms  = [for u in local.users : u.nom]
}
```

## Pièges courants

- Oublier la conversion : chaque valeur lue est une chaîne.
- Oublier la ligne d'en-tête.

## À retenir

- L'en-tête donne le nom des attributs.
- Une ligne devient un objet.
