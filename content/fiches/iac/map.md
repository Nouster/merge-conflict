---
mot: MAP
titre: Type map
niveau: 1
voir_aussi: [BOOL, ARGUMENT, FOREACH]
docs:
  - titre: Documentation de Terraform – Types
    url: https://developer.hashicorp.com/terraform/language/expressions/types
defis:
  - affirmation: "Les valeurs d'une `map(string)` peuvent être de n'importe quel type."
    reponse: faux
    explication: "Elles sont toutes du même type."
    phrase: "Mélanger les types dans une `map` : toutes les valeurs partagent le même."
  - affirmation: "On retrouve une valeur d'une map grâce à sa clé."
    reponse: vrai
    explication: "Par exemple `var.tags[\"env\"]`."
    phrase: "Une `map` associe des clés à des valeurs de même type."
---

## Définition

Une **`map`** regroupe des **valeurs de même type**, chacune repérée par une **clé** texte.

## Analogie

Un annuaire : à chaque nom correspond un numéro.

## En pratique

```hcl
variable "tags" {
  type    = map(string)        # clés libres, valeurs texte
  default = { env = "prod" }
}
```

## Pièges courants

- Mélanger les types dans une `map` : toutes les valeurs partagent le même.
- La confondre avec `object`, qui fixe les attributs et leurs types.

## À retenir

- Une `map` associe des clés à des valeurs de même type.
- Accès par clé : `var.tags["env"]`.
