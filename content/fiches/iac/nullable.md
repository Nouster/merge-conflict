---
mot: NULLABLE
titre: nullable
niveau: 2
voir_aussi: [INPUT, MANDATORY, DEFAULTS]
docs:
  - titre: Documentation de Terraform – Les variables d'entrée
    url: https://developer.hashicorp.com/terraform/language/values/variables#disallowing-null-input-values
defis:
  - affirmation: "Par défaut, une variable refuse la valeur null."
    reponse: faux
    explication: "Elle l'accepte, et null écrase la valeur par défaut."
    phrase: "Oublier que, sans lui, `null` écrase la valeur par défaut."
  - affirmation: "Avec `nullable = false`, passer null utilise la valeur par défaut."
    reponse: vrai
    explication: "Ou échoue s'il n'y en a pas."
    phrase: "null retombe alors sur la valeur par défaut."
---

## Définition

`nullable = false` interdit la valeur **null** pour une variable. Si l'appelant passe `null`, Terraform prend la **valeur par défaut** au lieu de l'accepter, ou échoue s'il n'y en a pas.

## Analogie

Un champ de formulaire qui refuse d'être laissé vide.

## En pratique

```hcl
variable "taille" {
  type     = string
  default  = "t3.micro"
  nullable = false
}
```

## Pièges courants

- Oublier que, sans lui, `null` écrase la valeur par défaut.
- S'en servir à la place d'une vraie validation des valeurs permises.

## À retenir

- nullable = false refuse null.
- null retombe alors sur la valeur par défaut.
