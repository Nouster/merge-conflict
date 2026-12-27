---
mot: BOOL
titre: Type bool
niveau: 1
voir_aussi: [ARGUMENT, MAP]
docs:
  - titre: Documentation de Terraform – Types
    url: https://developer.hashicorp.com/terraform/language/expressions/types
defis:
  - affirmation: "Un `bool` HCL accepte les valeurs `yes` et `no`."
    reponse: faux
    explication: "Seuls `true` et `false` sont des booléens."
    phrase: "Écrire `yes` pour un `bool` : HCL attend `true` ou `false`."
  - affirmation: "Un `bool` vaut `true` ou `false`."
    reponse: vrai
    explication: "Ce sont les deux seules valeurs, hors `null`."
    phrase: "`bool` : `true` ou `false`."
---

## Définition

**`bool`** est le type HCL d'une valeur **vraie ou fausse**. Il sert souvent à activer ou non une option.

## Analogie

Un interrupteur : allumé ou éteint.

## En pratique

```hcl
variable "actif" {
  type    = bool   # true ou false
  default = true
}
```

## Pièges courants

- Écrire `yes` pour un `bool` : HCL attend `true` ou `false`.
- Mettre la valeur entre guillemets par habitude : c'est alors une chaîne à convertir.

## À retenir

- `bool` : `true` ou `false`.
- Pratique pour les options à activer.
