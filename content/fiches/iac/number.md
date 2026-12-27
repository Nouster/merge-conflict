---
mot: NUMBER
titre: "Le type number"
niveau: 1
voir_aussi: [HCL, VALIDATE]
docs:
  - titre: "Terraform – Types et valeurs"
    url: https://developer.hashicorp.com/terraform/language/expressions/types
defis:
  - affirmation: "HCL a des types séparés pour les entiers et les décimaux."
    reponse: faux
    explication: "`number` couvre les deux."
    phrase: "Chercher un type `int` : HCL n'a que `number`."
  - affirmation: "`3` et `0.5` sont de type `number`."
    reponse: vrai
    explication: "Entiers et décimaux partagent le même type."
    phrase: "`number` accepte entiers et décimaux."
---

## Définition

**number** est le type HCL des **valeurs numériques**. Il permet de refuser une variable qui n'est pas un nombre.

## Analogie

Une case de formulaire « âge » : on y écrit des chiffres, pas une phrase.

## En pratique

```hcl
variable "instances" {
  type    = number # un nombre attendu
  default = 2
}
```

## Pièges courants

- Chercher un type `int` : HCL n'a que `number`.
- Mettre des guillemets par habitude : `"2"` est un texte, même s'il est converti.

## À retenir

- `number` accepte entiers et décimaux.
- Il se déclare avec `type`.
