---
mot: LABEL
titre: "Étiquette de bloc (label)"
niveau: 1
voir_aussi: [BLOC, HCL, RESOURCE]
docs:
  - titre: "Terraform – Syntaxe"
    url: https://developer.hashicorp.com/terraform/language/syntax/configuration
defis:
  - affirmation: "Tous les blocs HCL ont exactement deux étiquettes."
    reponse: faux
    explication: "Cela dépend du type : `locals` n'en a aucune, `variable` une, `resource` deux."
    phrase: "Croire que le nombre d'étiquettes est fixe : il dépend du type de bloc."
  - affirmation: "Dans `resource \"aws_vpc\" \"main\"`, `main` est une étiquette."
    reponse: vrai
    explication: "C'est le nom local, utilisé dans les références."
    phrase: "Les étiquettes nomment le bloc."
---

## Définition

Un **label** est un **nom entre guillemets** placé après le type d'un bloc. Il permet de l'identifier et d'y faire référence.

## Analogie

L'étiquette collée sur un carton : le type dit « carton », l'étiquette dit lequel.

## En pratique

```hcl
module "network" { # "network" : étiquette
  source = "./network"
}
```

## Pièges courants

- Croire que le nombre d'étiquettes est fixe : il dépend du type de bloc.
- Croire que le nom local est le nom réel de l'objet dans le cloud.

## À retenir

- Les étiquettes nomment le bloc.
- Elle sert dans les références.
