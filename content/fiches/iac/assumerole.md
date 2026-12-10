---
mot: ASSUMEROLE
titre: AssumeRole
niveau: 3
voir_aussi: [IAM, OIDC, COMPTE]
docs:
  - titre: Documentation d'AWS – AssumeRole
    url: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html
defis:
  - affirmation: "AssumeRole donne des identifiants permanents."
    reponse: faux
    explication: "Ils sont temporaires."
    phrase: "Faire confiance à « tout le compte » dans la politique d'approbation du rôle."
  - affirmation: "Terraform peut endosser un rôle différent par compte."
    reponse: vrai
    explication: "Une identité, plusieurs comptes."
    phrase: "Terraform s'en sert pour déployer dans plusieurs comptes."
---

## Définition

**AssumeRole** est l'action STS qui permet d'**endosser un rôle** et de recevoir des **identifiants temporaires**. Terraform s'en sert pour déployer dans plusieurs comptes avec une seule identité de départ, et la CI pour éviter les clés permanentes.

## Analogie

Enfiler un gilet de sécurité prêté pour la durée d'une visite de chantier.

## En pratique

```hcl
provider "aws" {
  alias  = "prod"
  region = "eu-west-3"

  assume_role {
    role_arn = "arn:aws:iam::123456789012:role/deploiement"
  }
}
```

## Pièges courants

- Faire confiance à « tout le compte » dans la politique d'approbation du rôle.
- Donner au rôle endossé plus de droits que nécessaire.

## À retenir

- AssumeRole donne des identifiants temporaires.
- Terraform s'en sert pour déployer dans plusieurs comptes.
