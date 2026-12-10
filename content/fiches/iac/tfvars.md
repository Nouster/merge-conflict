---
mot: TFVARS
titre: Fichier .tfvars
niveau: 1
voir_aussi: [BLOC, ARGUMENT, VERSIONNER]
docs:
  - titre: Documentation de Terraform – Affecter des valeurs aux variables
    url: https://developer.hashicorp.com/terraform/language/values/variables#variable-definitions-tfvars-files
defis:
  - affirmation: "Un fichier `.tfvars` déclare de nouvelles variables."
    reponse: faux
    explication: "Il donne des valeurs à des variables déclarées."
    phrase: "Y mettre des mots de passe et le committer : il finit dans l'historique Git."
  - affirmation: "`terraform.tfvars` est chargé automatiquement."
    reponse: vrai
    explication: "Les autres via `-var-file`."
    phrase: "`terraform.tfvars` est chargé tout seul, les autres avec `-var-file`."
---

## Définition

Un fichier **.tfvars** donne des **valeurs** aux variables déclarées dans les blocs `variable`. On en fait souvent un par environnement (`dev.tfvars`, `prod.tfvars`) pour réutiliser le même code.

## Analogie

La fiche de réglages d'une machine : même machine, réglages différents selon l'atelier.

## En pratique

```bash
terraform plan -var-file=prod.tfvars
```

## Pièges courants

- Y mettre des mots de passe et le committer : il finit dans l'historique Git.
- Donner une valeur à une variable jamais déclarée : Terraform prévient.

## À retenir

- Un `.tfvars` donne des valeurs, il ne déclare rien.
- `terraform.tfvars` est chargé tout seul, les autres avec `-var-file`.
