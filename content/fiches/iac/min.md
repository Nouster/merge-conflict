---
mot: MIN
titre: "min"
niveau: 3
voir_aussi: [ELEMENT]
docs:
  - titre: "Terraform – Fonction min"
    url: https://developer.hashicorp.com/terraform/language/functions/min
defis:
  - affirmation: "`min([3, 1, 2])` accepte directement une liste."
    reponse: faux
    explication: "Il faut la déplier : `min([3, 1, 2]...)`."
    phrase: "Passer une liste telle quelle : il faut la déplier avec trois points."
  - affirmation: "`min(12, 54, 3)` renvoie `3`."
    reponse: vrai
    explication: "C'est le plus petit des nombres donnés."
    phrase: "min renvoie le plus petit nombre."
---

## Définition

**`min`** renvoie le **plus petit** des nombres donnés. Sert à plafonner une valeur, par exemple un nombre de serveurs.

## Analogie

Choisir le moins cher de plusieurs devis.

## En pratique

```hcl
locals {
  serveurs = min(var.demandes, 5) # jamais plus de 5
}
```

## Pièges courants

- Passer une liste telle quelle : il faut la déplier avec trois points.
- La confondre avec `max` pour plafonner : un plafond s'écrit avec `min`.

## À retenir

- min renvoie le plus petit nombre.
- Les arguments sont des nombres séparés.
