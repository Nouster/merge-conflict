---
mot: AZURE
titre: "Azure"
niveau: 1
voir_aussi: [PROVIDER, ACCOUNT, CLOUD]
docs:
  - titre: "Microsoft – Documentation de Bicep"
    url: https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview
defis:
  - affirmation: "Bicep sert à déployer des ressources chez AWS."
    reponse: faux
    explication: "Bicep cible Azure."
    phrase: "Utiliser Bicep hors d'Azure : ce langage est fait pour lui."
  - affirmation: "Azure est le cloud de Microsoft."
    reponse: vrai
    explication: "Il propose machines, réseaux et services à la demande."
    phrase: "Azure est le cloud de Microsoft."
---

## Définition

**Azure** est le **cloud de Microsoft**. On le pilote par le portail, la CLI `az`, Bicep ou Terraform.

## Analogie

Un grand loueur de matériel : on prend ce qu'il faut et on paie l'usage.

## En pratique

```bash
az login
az group create --name demo --location westeurope # groupe de ressources
```

## Pièges courants

- Utiliser Bicep hors d'Azure : ce langage est fait pour lui.
- Oublier le groupe de ressources, qui contient les ressources.

## À retenir

- Azure est le cloud de Microsoft.
- Bicep et `azurerm` le ciblent.
