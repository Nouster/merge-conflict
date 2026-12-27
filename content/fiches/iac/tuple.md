---
mot: TUPLE
titre: tuple
niveau: 2
voir_aussi: [ANY, TOMAP]
docs:
  - titre: Documentation de Terraform – Contraintes de type
    url: https://developer.hashicorp.com/terraform/language/expressions/type-constraints
defis:
  - affirmation: "Un tuple impose le même type à tous ses éléments."
    reponse: faux
    explication: "Chaque position a son type."
    phrase: "Le confondre avec une liste, dont les éléments partagent un type."
  - affirmation: "Un tuple peut mêler texte et nombre."
    reponse: vrai
    explication: "Selon la contrainte de chaque position."
    phrase: "Un type par position."
---

## Définition

Un **tuple** est une suite ordonnée dont **chaque position a son propre type**. Une liste, elle, impose le même type à tous ses éléments.

## Analogie

Une fiche d'identité : la première case est un nom, la deuxième un âge.

## En pratique

```hcl
variable "serveur" {
  type    = tuple([string, number, bool])
  default = ["web", 2, true]   # ordre et types imposés
}
```

## Pièges courants

- Le confondre avec une liste, dont les éléments partagent un type.
- Le confondre avec un set, qui n'a ni ordre ni doublons.

## À retenir

- Un type par position.
- La longueur est fixée par la contrainte.
