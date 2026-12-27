---
mot: ANY
titre: any
niveau: 2
voir_aussi: [TUPLE, TOMAP]
docs:
  - titre: Documentation de Terraform – Contraintes de type
    url: https://developer.hashicorp.com/terraform/language/expressions/type-constraints
defis:
  - affirmation: "`list(any)` accepte des éléments sans aucun type commun."
    reponse: faux
    explication: "Terraform cherche un type unique."
    phrase: "Croire que `list(any)` accepte un mélange libre : tous les éléments doivent avoir un type commun."
  - affirmation: "Avec `any`, Terraform déduit le type."
    reponse: vrai
    explication: "C'est le rôle de ce joker."
    phrase: "`any` est remplacé par un type déduit."
---

## Définition

**`any`** est un **mot-clé joker** dans une contrainte de type : Terraform **déduit** le type à partir de la valeur reçue.

## Analogie

Une case « à remplir plus tard » sur un formulaire : elle finit toujours par contenir quelque chose de précis.

## En pratique

```hcl
variable "ports" {
  type = list(any)   # type déduit de la valeur
}
```

## Pièges courants

- Croire que `list(any)` accepte un mélange libre : tous les éléments doivent avoir un type commun.
- L'utiliser par facilité : un type précis donne de meilleurs messages d'erreur.

## À retenir

- `any` est remplacé par un type déduit.
- Préférer un type précis quand on le connaît.
