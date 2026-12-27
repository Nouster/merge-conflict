---
mot: MAX
titre: max
niveau: 2
voir_aussi: [INDEX, DISTINCT]
docs:
  - titre: Documentation de Terraform – max
    url: https://developer.hashicorp.com/terraform/language/functions/max
defis:
  - affirmation: "En Terraform, max accepte directement une liste comme unique argument."
    reponse: faux
    explication: "Il attend des nombres séparés : on déplie la liste avec trois points."
    phrase: "Passer une liste telle quelle : il faut la déplier avec trois points."
  - affirmation: "max renvoie le plus grand des nombres donnés."
    reponse: vrai
    explication: "C'est son seul rôle."
    phrase: "max garde le plus grand nombre."
---

## Définition

**`max`** renvoie **le plus grand** des nombres qu'on lui donne. Elle sert souvent à imposer un minimum, par exemple jamais moins de deux serveurs.

## Analogie

Le podium d'une course dont on ne garde que la meilleure marque.

## En pratique

```hcl
locals {
  nb = max(2, var.demande)   # au moins 2
  top = max([4, 9, 1]...)    # 9
}
```

## Pièges courants

- Passer une liste telle quelle : il faut la déplier avec trois points.
- Croire que `max(2, x)` plafonne à 2 : il garantit au contraire un plancher.

## À retenir

- max garde le plus grand nombre.
- `...` déplie une liste.
