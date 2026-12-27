---
mot: LIST
titre: Type list
niveau: 2
voir_aussi: [FOREACH, EACH, TUPLE, HCL]
docs:
  - titre: "Documentation Terraform – Types et valeurs"
    url: https://developer.hashicorp.com/terraform/language/expressions/types
defis:
  - affirmation: "Une `list` supprime automatiquement les valeurs en double."
    reponse: faux
    explication: "C'est le rôle d'un `set` ; la liste garde doublons et ordre."
    phrase: "Croire qu'une liste élimine les doublons : elle les garde, contrairement à un ensemble."
  - affirmation: "Les éléments d'une `list` sont repérés par un index qui commence à 0."
    reponse: vrai
    explication: "`var.zones[0]` est le premier élément."
    phrase: "Une liste est ordonnée, et son index commence à 0."
---

## Définition

Une **`list`** est une **suite ordonnée de valeurs de même type**, écrite entre crochets. Elle sert à regrouper plusieurs valeurs dans une seule variable.

## Analogie

Une file d'attente numérotée : chacun a sa place, et deux personnes peuvent porter le même prénom.

## En pratique

```hcl
variable "zones" {
  type    = list(string)   # suite ordonnée de textes
  default = ["eu-west-3a", "eu-west-3b"]
}

output "premiere" {
  value = var.zones[0]
}
```

## Pièges courants

- Croire qu'une liste élimine les doublons : elle les garde, contrairement à un ensemble.
- La passer telle quelle à `for_each` : il faut un ensemble ou une map (`toset(var.zones)`).

## À retenir

- Une liste est ordonnée, et son index commence à 0.
- `list(type)` impose un seul type d'élément.
