---
mot: REGISTRY
titre: Registre de modules
niveau: 2
voir_aussi: [MODULE, PROVIDER, TILDE]
docs:
  - titre: Registre Terraform
    url: https://registry.terraform.io/
defis:
  - affirmation: "Un module du registre public est toujours sûr à utiliser sans le lire."
    reponse: faux
    explication: "On le relit et on fixe sa version."
    phrase: "Ne pas fixer de version : la prochaine version majeure casse le projet."
  - affirmation: "Le registre héberge aussi les providers."
    reponse: vrai
    explication: "Pas seulement des modules."
    phrase: "On fixe toujours la version d'un module public."
---

## Définition

Le **registre** Terraform est un **catalogue public** de modules et de providers. On appelle un module avec `source = "espace/nom/fournisseur"` et une `version`. OpenTofu a son propre registre, compatible.

## Analogie

Une bibliothèque de plans tout prêts, empruntables gratuitement.

## En pratique

```hcl
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 5.0"

  name = "principal"
  cidr = "10.0.0.0/16"
}
```

## Pièges courants

- Ne pas fixer de version : la prochaine version majeure casse le projet.
- Prendre un module populaire sans lire ce qu'il crée.

## À retenir

- Le registre partage modules et providers.
- On fixe toujours la version d'un module public.
