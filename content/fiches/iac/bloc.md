---
mot: BLOC
titre: Bloc HCL
niveau: 1
voir_aussi: [HCL, ARGUMENT, RESOURCE]
docs:
  - titre: Documentation de Terraform – Syntaxe de configuration
    url: https://developer.hashicorp.com/terraform/language/syntax/configuration
defis:
  - affirmation: "Un bloc HCL se ferme par le mot end."
    reponse: faux
    explication: "Par une accolade."
    phrase: "Oublier une accolade fermante : l'erreur est signalée bien plus bas dans le fichier."
  - affirmation: "Un bloc peut en contenir d'autres."
    reponse: vrai
    explication: "Des blocs imbriqués."
    phrase: "Un bloc peut contenir d'autres blocs."
---

## Définition

Un **bloc** est l'unité de base du HCL : un **type**, parfois des **étiquettes**, puis un corps entre **accolades**. `resource`, `variable`, `output` et `provider` sont des blocs, et un bloc peut en contenir d'autres.

## Analogie

Une fiche cartonnée avec un titre et des lignes à remplir.

## En pratique

```hcl
variable "region" {
  type    = string
  default = "eu-west-3"
}

provider "aws" {
  region = var.region
}
```

## Pièges courants

- Oublier une accolade fermante : l'erreur est signalée bien plus bas dans le fichier.
- Confondre bloc et argument : `tags = { … }` est un argument, `lifecycle { … }` un bloc.

## À retenir

- Type, étiquettes, puis corps entre accolades.
- Un bloc peut contenir d'autres blocs.
