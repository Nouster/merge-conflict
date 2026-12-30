---
mot: LOCALS
titre: Bloc locals
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Bloc locals
  url: https://developer.hashicorp.com/terraform/language/values/locals
defis:
- affirmation: Une valeur locale évite de répéter une expression dans un module.
  reponse: vrai
  explication: Une valeur locale factorise une expression.
  phrase: Une valeur locale factorise une expression
- affirmation: Une valeur locale peut être fournie avec l'option -var.
  reponse: faux
  explication: On lit la valeur avec local au singulier.
  phrase: 'Écrire locals.prefix : on lit la valeur avec local au singulier.'
---

## Définition

Un bloc locals **nomme des valeurs calculées dans un module**. Il évite de répéter la même expression à plusieurs endroits.

## Analogie

Noter un résultat en marge pour ne pas refaire le calcul.

## En pratique

```hcl
variable "env" {
  type = string
}
locals {
  prefix = "app-${var.env}"   # calculé une fois
}
output "nom" {
  value = "${local.prefix}-web"
}
```

## Pièges courants

- Écrire locals.prefix : on lit la valeur avec local au singulier.
- Vouloir la régler depuis l'extérieur : pour cela il faut une variable.

## À retenir

- Une valeur locale factorise une expression
- Seule une variable se règle à l'appel
