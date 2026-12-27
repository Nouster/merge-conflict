---
mot: VARIABLE
titre: variable
niveau: 1
voir_aussi: [INPUT, TFVARS]
docs:
  - titre: Documentation de Terraform – Variables d'entrée
    url: https://developer.hashicorp.com/terraform/language/values/variables
defis:
  - affirmation: "Une variable Terraform peut être réaffectée au cours d'un apply."
    reponse: faux
    explication: "Sa valeur est fixée pour toute l'exécution."
    phrase: "La traiter comme une variable de programme : elle ne change pas en cours de route."
  - affirmation: "On lit une variable avec le préfixe var."
    reponse: vrai
    explication: "var.region lit la variable region."
    phrase: "variable déclare, var.nom lit."
---

## Définition

Un bloc **variable** déclare un **paramètre d'entrée** : la même configuration sert à plusieurs cas. Les `locals`, eux, sont calculés à l'intérieur.

## Analogie

Les cases à remplir d'un formulaire réutilisable.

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

- La traiter comme une variable de programme : elle ne change pas en cours de route.
- Mettre un mot de passe dans `default`.

## À retenir

- variable déclare, var.nom lit.
- On la lit avec `var.`.
