---
mot: PROVIDER
titre: Provider
niveau: 2
voir_aussi: [TERRAFORM, HCL, STATE]
docs:
  - titre: Terraform – Les providers
    url: https://developer.hashicorp.com/terraform/language/providers
defis:
  - affirmation: "Terraform embarque d'office tous les providers."
    reponse: faux
    explication: "Il télécharge ceux qui sont déclarés, lors de `terraform init`."
    phrase: "Oublier `terraform init` : sans lui, le provider n'est pas téléchargé."
  - affirmation: "`terraform init` télécharge les providers déclarés."
    reponse: vrai
    explication: "C'est la première commande à lancer."
    phrase: "Téléchargé par `terraform init`."
---

## Définition

Un **provider** est le plugin qui permet à Terraform de **parler à un service précis** : AWS, Azure, GitHub, Kubernetes… Il fournit les types de ressources disponibles. On le déclare, puis `terraform init` le télécharge.

## Analogie

L'interprète : Terraform parle une seule langue, le provider la traduit pour chaque fournisseur.

## En pratique

```hcl
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "eu-west-3"
}
```

## Pièges courants

- Ne pas fixer la version du provider : une mise à jour peut changer le résultat du plan.
- Oublier `terraform init` : sans lui, le provider n'est pas téléchargé.

## À retenir

- Un plugin par service : AWS, Azure, GitHub…
- Téléchargé par `terraform init`.
- Version à fixer.
