---
mot: TERRAFORM
titre: "Terraform"
niveau: 2
voir_aussi: [ARGOCD, PROGRESSIVE, TRIVY]
docs:
  - titre: "developer.hashicorp.com – Terraform"
    url: https://developer.hashicorp.com/terraform/intro
defis:
  - affirmation: "`terraform plan` montre les changements avant de les faire."
    reponse: vrai
    explication: "**Terraform** décrit l'infrastructure en HCL, puis calcule et applique les changements."
    phrase: "Infrastructure en code."
  - affirmation: "Le fichier d'état de Terraform est sans danger à publier."
    reponse: faux
    explication: "Le fichier d'état peut contenir des secrets."
    phrase: "Modifier à la main crée un écart que le prochain plan annule."
---

## Définition

**Terraform** décrit l'infrastructure en HCL, puis calcule et applique les changements.

## Analogie

L'architecte qui compare plan et chantier.

## En pratique

```bash
terraform plan -out=tf.plan
terraform apply tf.plan
```

## Pièges courants

- Modifier à la main crée un écart que le prochain plan annule.
- Le fichier d'état peut contenir des secrets.

## À retenir

- Infrastructure en code.
- `plan` avant `apply`.
