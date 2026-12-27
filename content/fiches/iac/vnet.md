---
mot: VNET
titre: Azure Virtual Network
niveau: 3
voir_aussi: [CLOUD, LANDINGZONE]
docs:
  - titre: Documentation Azure – Réseau virtuel
    url: https://learn.microsoft.com/azure/virtual-network/virtual-networks-overview
defis:
  - affirmation: "Deux VNet communiquent entre eux dès leur création."
    reponse: faux
    explication: "Il faut un appairage ou une passerelle."
    phrase: "Croire que deux VNet se voient d'office : il faut un peering."
  - affirmation: "Un VNet se découpe en sous-réseaux."
    reponse: vrai
    explication: "Chaque sous-réseau prend une partie de la plage d'adresses."
    phrase: "Un VNet, des sous-réseaux."
---

## Définition

Un **VNet** est un **réseau privé** dans Azure. Il isole les ressources et se découpe en **sous-réseaux**.

## Analogie

Un immeuble privé divisé en étages, avec ses propres portes.

## En pratique

```bash
az network vnet create \
  --resource-group rg-app --name vnet-app \
  --address-prefixes 10.0.0.0/16
```

## Pièges courants

- Croire que deux VNet se voient d'office : il faut un peering.
- Choisir des plages d'adresses qui se chevauchent : l'appairage devient impossible.

## À retenir

- Un VNet, des sous-réseaux.
- Planifier les plages d'adresses.
