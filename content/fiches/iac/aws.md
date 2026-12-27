---
mot: AWS
titre: "AWS"
niveau: 1
voir_aussi: [CLOUD, TERRAFORM, PROVIDER]
docs:
  - titre: Fournisseur AWS de Terraform
    url: https://registry.terraform.io/providers/hashicorp/aws/latest/docs
defis:
  - affirmation: "Terraform ne fonctionne qu'avec AWS."
    reponse: faux
    explication: "Il a des providers pour de nombreux services."
    phrase: "Croire Terraform lié à AWS : ce n'est qu'un provider parmi d'autres."
  - affirmation: "La région choisie détermine où les ressources sont créées."
    reponse: vrai
    explication: "C'est le réglage `region` du provider."
    phrase: "La région dit où tout est créé."
---

## Définition

**AWS** (Amazon Web Services) est le **cloud d'Amazon** : serveurs, stockage et bases loués à la demande.

## Analogie

Une zone d'activité où l'on loue des locaux équipés au lieu de construire.

## En pratique

```hcl
provider "aws" {
  region = "eu-west-3"   # Paris
}
```

## Pièges courants

- Croire Terraform lié à AWS : ce n'est qu'un provider parmi d'autres.
- Écrire les clés d'accès dans le code.

## À retenir

- Le cloud d'Amazon.
- La région dit où tout est créé.
