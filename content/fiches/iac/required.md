---
mot: REQUIRED
titre: required_providers
niveau: 2
voir_aussi: [PROVIDER, TERRAFORM, TILDE]
docs:
  - titre: Documentation de Terraform – Exigences des providers
    url: https://developer.hashicorp.com/terraform/language/providers/requirements
defis:
  - affirmation: "`required_providers` configure la région du provider."
    reponse: faux
    explication: "La région va dans le bloc `provider`."
    phrase: "Y mettre la configuration : il ne liste que sources et versions."
  - affirmation: "`required_providers` se place dans le bloc `terraform`."
    reponse: vrai
    explication: "Il donne source et version de chaque provider."
    phrase: "Source et version."
---

## Définition

**`required_providers`** **liste les providers nécessaires**, avec leur source et les versions acceptées.

## Analogie

La liste des outils à apporter, avec la taille voulue pour chacun.

## En pratique

```hcl
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0" # versions acceptées
    }
  }
}
```

## Pièges courants

- Y mettre la configuration : il ne liste que sources et versions.
- Ne fixer aucune version : une nouvelle majeure peut casser le projet.

## À retenir

- Source et version.
- Il vit dans `terraform { }`.
