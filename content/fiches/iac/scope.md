---
mot: SCOPE
titre: targetScope (Bicep)
niveau: 3
voir_aussi: [SYNTH, GENERATE]
docs:
  - titre: "Bicep – Portée d'un déploiement"
    url: https://learn.microsoft.com/fr-fr/azure/azure-resource-manager/bicep/deploy-to-subscription
defis:
  - affirmation: "Un fichier Bicep se déploie par défaut sur tout l'abonnement."
    reponse: faux
    explication: "La portée par défaut est le groupe de ressources."
    phrase: "Par défaut : groupe de ressources."
  - affirmation: "`targetScope` peut viser un abonnement."
    reponse: vrai
    explication: "Utile pour créer des groupes de ressources."
    phrase: "La portée fixe le niveau de déploiement."
---

## Définition

En Bicep, la **portée** (scope) indique **à quel niveau déployer** : groupe de ressources, abonnement, groupe d'administration ou locataire.

## Analogie

Choisir si une règle vaut pour un bureau, un étage ou tout l'immeuble.

## En pratique

```text
targetScope = 'subscription'

resource rg 'Microsoft.Resources/resourceGroups@2024-03-01' = {
  name: 'reseau'
  location: 'francecentral'
}
```

## Pièges courants

- Utiliser la commande de déploiement d'un autre niveau.
- Oublier `scope` sur un module destiné ailleurs.

## À retenir

- Par défaut : groupe de ressources.
- La portée fixe le niveau de déploiement.
