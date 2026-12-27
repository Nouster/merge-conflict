---
mot: STORAGE
titre: Storage (stockage)
niveau: 1
voir_aussi: [CLOUD, VOLUME]
docs:
  - titre: Documentation d'Azure – Comptes de stockage
    url: https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview
defis:
  - affirmation: "Stocker des fichiers dans le cloud est toujours gratuit."
    reponse: faux
    explication: "Le stockage est facturé, selon le volume et l'usage."
    phrase: "Oublier des données inutilisées : elles continuent d'être facturées."
  - affirmation: "Les services de stockage conservent des fichiers ou des disques."
    reponse: vrai
    explication: "Objets, fichiers et disques en sont les formes courantes."
    phrase: "Le storage garde les données, le calcul les traite."
---

## Définition

**Storage** désigne la famille des services cloud qui **conservent les données** : objets, partages de fichiers, disques. Les données survivent ainsi aux machines.

## Analogie

Un garde-meuble : on loue la place, on y revient quand on veut.

## En pratique

```bash
az storage account create --name monstockage \
  --resource-group demo --sku Standard_LRS
```

## Pièges courants

- Oublier des données inutilisées : elles continuent d'être facturées.
- Oublier de supprimer les données et disques devenus inutiles.

## À retenir

- Le storage garde les données, le calcul les traite.
- Il se facture à l'usage.
