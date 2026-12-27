---
mot: SET
titre: set
niveau: 2
voir_aussi: [OBJECT, DISTINCT]
docs:
  - titre: Documentation de Terraform – Contraintes de type
    url: https://developer.hashicorp.com/terraform/language/expressions/type-constraints
defis:
  - affirmation: "On accède au premier élément d'un set avec l'index 0."
    reponse: faux
    explication: "Un set n'a ni ordre ni index."
    phrase: "Indexer un set : il n'a pas d'ordre."
  - affirmation: "Convertir une liste en set retire les doublons."
    reponse: vrai
    explication: "Un set ne contient chaque valeur qu'une fois."
    phrase: "toset élimine les répétitions."
---

## Définition

**`set`** est une collection de valeurs **sans ordre ni doublon**, toutes du même type. `for_each` l'accepte quand il contient des chaînes.

## Analogie

Un sac de jetons tous différents : on sait ce qu'il contient, pas dans quel ordre.

## En pratique

```hcl
resource "aws_iam_user" "u" {
  for_each = toset(["lea", "sam"])
  name     = each.value
}
```

## Pièges courants

- Indexer un set : il n'a pas d'ordre.
- Le confondre avec `list`, qui garde l'ordre et les doublons.

## À retenir

- toset élimine les répétitions.
- `toset` convertit une liste.
