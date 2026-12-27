---
mot: CONCAT
titre: concat
niveau: 2
voir_aussi: [COMPACT, SPLAT]
docs:
  - titre: Documentation de Terraform – concat
    url: https://developer.hashicorp.com/terraform/language/functions/concat
defis:
  - affirmation: "`concat` retire les doublons."
    reponse: faux
    explication: "Elle garde tout ; `distinct` les retire."
    phrase: "Attendre qu'elle dédoublonne le résultat."
  - affirmation: "`concat` garde l'ordre des listes données."
    reponse: vrai
    explication: "Elles sont mises bout à bout."
    phrase: "Bout à bout, dans l'ordre."
---

## Définition

**`concat`** **met plusieurs listes bout à bout** pour n'en faire qu'une.

## Analogie

Accrocher des wagons les uns derrière les autres.

## En pratique

```hcl
locals {
  ports = concat([80], [443, 8080]) # [80, 443, 8080]
}
```

## Pièges courants

- Attendre qu'elle dédoublonne le résultat.
- L'utiliser sur des maps : c'est `merge` qu'il faut.

## À retenir

- Bout à bout, dans l'ordre.
- Les doublons restent.
