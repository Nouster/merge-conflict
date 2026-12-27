---
mot: EXISTING
titre: "existing (Bicep)"
niveau: 3
voir_aussi: [DATASOURCE, AKS]
docs:
  - titre: "Bicep – Ressources existantes"
    url: https://learn.microsoft.com/azure/azure-resource-manager/bicep/existing-resource
defis:
  - affirmation: "Une ressource marquée `existing` est recréée au déploiement."
    reponse: faux
    explication: "Elle est seulement référencée : Bicep ne la déploie pas."
    phrase: "Croire que Bicep va la créer si elle manque."
  - affirmation: "`existing` permet de lire les propriétés d'une ressource déjà déployée."
    reponse: vrai
    explication: "Le nom symbolique donne accès à son identifiant et à ses propriétés."
    phrase: "Il référence sans déployer."
---

## Définition

Le mot-clé **`existing`** déclare dans Bicep une ressource **déjà présente**, pour la référencer sans la déployer.

## Analogie

Noter le numéro d'un voisin dans son carnet : on ne construit pas sa maison.

## En pratique

```text
resource sa 'Microsoft.Storage/storageAccounts@2023-01-01' existing = {
  name: 'mesjournaux' // déjà déployé
}
output id string = sa.id
```

## Pièges courants

- Croire que Bicep va la créer si elle manque.
- Se tromper de nom ou de portée : le déploiement échoue faute de ressource.

## À retenir

- Il référence sans déployer.
- Comparable au bloc `data` de Terraform.
