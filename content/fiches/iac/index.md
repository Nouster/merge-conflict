---
mot: INDEX
titre: index
niveau: 2
voir_aussi: [SUBSTR, ZIPMAP]
docs:
  - titre: Documentation de Terraform – index
    url: https://developer.hashicorp.com/terraform/language/functions/index_function
defis:
  - affirmation: "La fonction index de Terraform numérote les éléments à partir de 1."
    reponse: faux
    explication: "La numérotation commence à 0."
    phrase: "Compter à partir de 1 : le premier élément est en position 0."
  - affirmation: "index échoue si la valeur cherchée est absente de la liste."
    reponse: vrai
    explication: "Elle produit une erreur au lieu de renvoyer -1."
    phrase: "Une valeur absente fait échouer index."
---

## Définition

**`index`** donne la **position d'une valeur** dans une liste, en comptant à partir de 0. Elle sert à retrouver le rang d'un élément, pour calculer un numéro de sous-réseau par exemple.

## Analogie

Chercher à quelle place est assis un invité, le premier siège portant le numéro 0.

## En pratique

```hcl
locals {
  zones = ["a", "b", "c"]
  rang  = index(local.zones, "b")   # 1
}
```

## Pièges courants

- Compter à partir de 1 : le premier élément est en position 0.
- La confondre avec `element`, qui va de la position à la valeur.

## À retenir

- Une valeur absente fait échouer index.
- On compte à partir de 0.
