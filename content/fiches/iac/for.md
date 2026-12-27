---
mot: FOR
titre: "Expression for"
niveau: 2
voir_aussi: [HCL, FOREACH]
docs:
  - titre: "Terraform – expressions for"
    url: https://developer.hashicorp.com/terraform/language/expressions/for
defis:
  - affirmation: "Une expression `for` crée plusieurs ressources."
    reponse: faux
    explication: "Elle transforme des valeurs ; `for_each` crée des instances."
    phrase: "L'utiliser pour créer des ressources à la place de `for_each`."
  - affirmation: "Une expression `for` peut filtrer avec `if`."
    reponse: vrai
    explication: "La clause écarte des éléments."
    phrase: "Crochets : liste ; accolades : map."
---

## Définition

Une expression **`for`** **transforme une collection en une autre** : liste ou map, avec un filtre facultatif.

## Analogie

Une chaîne qui prend chaque pièce, la retouche et la dépose dans une nouvelle caisse.

## En pratique

```hcl
locals {
  majuscules = [for n in var.noms : upper(n)]             # liste
  longueurs  = { for n in var.noms : n => length(n) }     # map
}
```

## Pièges courants

- L'utiliser pour créer des ressources à la place de `for_each`.
- Oublier `=>` dans la forme à accolades.

## À retenir

- Crochets : liste ; accolades : map.
- `if` filtre.
