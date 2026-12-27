---
mot: AZURERM
titre: "Provider azurerm"
niveau: 2
voir_aussi: [PROVIDER, BACKEND]
docs:
  - titre: "Terraform – backend azurerm"
    url: https://developer.hashicorp.com/terraform/language/backend/azurerm
defis:
  - affirmation: "Le backend azurerm exige une table à part pour verrouiller l'état."
    reponse: faux
    explication: "Il utilise le bail natif des blobs."
    phrase: "Oublier le bloc `features {}` du provider."
  - affirmation: "`azurerm` désigne à la fois un provider et un backend."
    reponse: vrai
    explication: "L'un crée les ressources, l'autre stocke l'état."
    phrase: "est le nom du **provider** Terraform pour Azure et du **backend** qui range l'état dans un blob."
---

## Définition

**`azurerm`** est le nom du **provider** Terraform pour Azure et du **backend** qui range l'état dans un blob.

## Analogie

La même enseigne qui construit les maisons et loue le coffre où l'on garde les plans.

## En pratique

```hcl
terraform {
  backend "azurerm" {   # état stocké dans un blob
    storage_account_name = "moncompte"
    container_name       = "tfstate"
    key                  = "prod.tfstate"
  }
}
```

## Pièges courants

- Oublier le bloc `features {}` du provider.
- Créer le stockage de l'état avec le projet qui s'en sert.

## À retenir

- Azure pour Terraform.
- Le backend verrouille l'état.
