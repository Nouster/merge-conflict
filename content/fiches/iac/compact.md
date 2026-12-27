---
mot: COMPACT
titre: compact
niveau: 2
voir_aussi: [CONCAT, COALESCE]
docs:
  - titre: Documentation de Terraform – compact
    url: https://developer.hashicorp.com/terraform/language/functions/compact
defis:
  - affirmation: "`compact` retire les doublons d'une liste."
    reponse: faux
    explication: "Il retire les textes vides et `null` ; `distinct` gère les doublons."
    phrase: "Le confondre avec `distinct` : il ne touche pas aux doublons."
  - affirmation: "`compact` garde l'ordre des éléments restants."
    reponse: vrai
    explication: "Il ne fait que filtrer."
    phrase: "Il filtre, sans trier."
---

## Définition

**`compact`** **retire d'une liste de textes les éléments vides ou `null`**.

## Analogie

Ôter les enveloppes vides d'une pile sans changer l'ordre des autres.

## En pratique

```hcl
locals {
  noms = compact(["web", "", "api"]) # ["web", "api"]
}
```

## Pièges courants

- Le confondre avec `distinct` : il ne touche pas aux doublons.
- L'appliquer à une map : il attend une liste de textes.

## À retenir

- Il filtre, sans trier.
- Vides et `null` disparaissent.
