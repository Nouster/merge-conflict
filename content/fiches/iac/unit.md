---
mot: UNIT
titre: Unit (Terragrunt)
niveau: 3
voir_aussi: [STATE, MODULE]
docs:
  - titre: Documentation de Terragrunt – Units
    url: https://terragrunt.gruntwork.io/docs/features/units/
defis:
  - affirmation: "Toutes les units d'un dépôt partagent forcément le même état."
    reponse: faux
    explication: "Chaque unit a son propre état."
    phrase: "Tout mettre dans une seule unit : une erreur touche alors tout."
  - affirmation: "Une unit est un dossier avec un `terragrunt.hcl`."
    reponse: vrai
    explication: "Elle se déploie de façon indépendante."
    phrase: "Unit : un dossier, un état."
---

## Définition

Une **unit** Terragrunt est un **dossier avec un `terragrunt.hcl`** : la plus petite brique **déployée seule**, avec son propre état.

## Analogie

Un appartement avec son compteur à lui dans un immeuble.

## En pratique

```text
# vpc/terragrunt.hcl
terraform {
  source = "git::https://example.com/modules//vpc"
}
```

## Pièges courants

- Tout mettre dans une seule unit : une erreur touche alors tout.
- Confondre unit et module : le module est le code, la unit le déploie.

## À retenir

- Unit : un dossier, un état.
- Une stack regroupe des units.
