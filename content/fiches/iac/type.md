---
mot: TYPE
titre: "type (variable)"
niveau: 1
voir_aussi: [HCL, TERRAFORM, LOGOUT]
docs:
  - titre: Documentation de Terraform – variable
    url: https://developer.hashicorp.com/terraform/language/block/variable
defis:
  - affirmation: "Sans `type`, une variable n'accepte que du texte."
    reponse: faux
    explication: "Elle accepte alors n'importe quelle valeur."
    phrase: "Croire que sans `type` la variable n'accepte que du texte."
  - affirmation: "`type = number` refuse la valeur `\"abc\"`."
    reponse: vrai
    explication: "Elle ne peut pas être convertie en nombre."
    phrase: "Une valeur impossible à convertir est refusée."
---

## Définition

**`type`** indique la **forme attendue** d'une variable : `string`, `number`, `bool`, `list(...)`. Les erreurs sortent avant tout changement.

## Analogie

La forme d'une prise : la mauvaise fiche n'entre pas.

## En pratique

```hcl
variable "zones" {
  type    = list(string)   # forme attendue
  default = ["eu-west-3a"]
}
```

## Pièges courants

- Croire que sans `type` la variable n'accepte que du texte.
- Mettre le type entre guillemets : on écrit `string`, pas `"string"`.

## À retenir

- Il contrôle la valeur.
- Une valeur impossible à convertir est refusée.
