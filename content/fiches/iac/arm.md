---
mot: ARM
titre: Modèles ARM
niveau: 2
voir_aussi: [CLOUD, AZURE]
docs:
  - titre: "Microsoft Learn – Modèles ARM"
    url: https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/overview
defis:
  - affirmation: "Bicep remplace le moteur de déploiement ARM."
    reponse: faux
    explication: "Bicep est traduit en modèle ARM avant le déploiement."
    phrase: "Croire que Bicep contourne ARM : il est traduit en modèle ARM."
  - affirmation: "Un modèle ARM est un fichier JSON déclaratif."
    reponse: vrai
    explication: "Il décrit les ressources Azure voulues."
    phrase: "Un modèle ARM, c'est du JSON déclaratif pour Azure."
---

## Définition

**ARM** (Azure Resource Manager) désigne le service de déploiement d'Azure et, par extension, ses **modèles JSON natifs** qui décrivent les ressources voulues.

## Analogie

Le formulaire officiel du guichet : Bicep le remplit pour toi.

## En pratique

```bash
az bicep build --file main.bicep     # produit le JSON ARM
az deployment group create \
  --resource-group demo --template-file main.json
```

## Pièges courants

- Croire que Bicep contourne ARM : il est traduit en modèle ARM.
- Écrire ce JSON à la main par habitude, alors que Bicep est bien plus lisible.

## À retenir

- Un modèle ARM, c'est du JSON déclaratif pour Azure.
- Bicep se compile en ARM.
