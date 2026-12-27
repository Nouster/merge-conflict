---
mot: ELEMENT
titre: "element"
niveau: 3
voir_aussi: [FOREACH, FORMATLIST]
docs:
  - titre: "Terraform – Fonction element"
    url: https://developer.hashicorp.com/terraform/language/functions/element
defis:
  - affirmation: "`element` échoue dès que l'indice dépasse la taille de la liste."
    reponse: faux
    explication: "L'indice repart au début de la liste."
    phrase: "La croire identique à liste[i] : element reboucle au lieu d'échouer."
  - affirmation: "`element([\"a\", \"b\"], 2)` renvoie `\"a\"`."
    reponse: vrai
    explication: "L'indice 2 reboucle sur la position 0."
    phrase: "element boucle sur la liste."
---

## Définition

**`element`** lit l'élément d'une liste à un indice donné, en **rebouclant** quand l'indice dépasse la fin. Pratique pour répartir à tour de rôle.

## Analogie

Distribuer des cartes autour d'une table : après le dernier joueur, on revient au premier.

## En pratique

```hcl
locals {
  zones = ["a", "b"]
  zone  = element(local.zones, 2) # "a"
}
```

## Pièges courants

- La croire identique à liste[i] : element reboucle au lieu d'échouer.
- L'appeler sur une liste vide : la fonction échoue.

## À retenir

- element boucle sur la liste.
- Le premier indice est 0.
