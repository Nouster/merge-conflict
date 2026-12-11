---
mot: INPUT
titre: Variable d'entrée
niveau: 2
voir_aussi: [CHILD, NULLABLE, TFVARS]
docs:
  - titre: Documentation de Terraform – Les variables d'entrée
    url: https://developer.hashicorp.com/terraform/language/values/variables
defis:
  - affirmation: "Une variable sans valeur par défaut fait échouer le plan."
    reponse: faux
    explication: "Terraform la demande."
    phrase: "Oublier le type : une chaîne passe là où un nombre était attendu."
  - affirmation: "Un bloc `validation` refuse une valeur hors des règles."
    reponse: vrai
    explication: "Avant tout changement."
    phrase: "`validation` refuse les valeurs hors règles."
---

## Définition

Une **variable d'entrée** est un paramètre d'un module, déclaré par un bloc `variable` avec son **type**, sa valeur par défaut et ses règles de **validation**. On lui donne une valeur par `.tfvars`, `-var` ou depuis le module parent.

## Analogie

Un bouton de réglage sur un appareil : on choisit la valeur, l'appareil fait le reste.

## En pratique

```hcl
variable "env" {
  type = string

  validation {
    condition     = contains(["dev", "prod"], var.env)
    error_message = "env doit valoir dev ou prod."
  }
}
```

## Pièges courants

- Oublier le type : une chaîne passe là où un nombre était attendu.
- Mettre trop de variables : le module devient un formulaire de cinquante champs.

## À retenir

- Une variable d'entrée est un paramètre typé du module.
- `validation` refuse les valeurs hors règles.
