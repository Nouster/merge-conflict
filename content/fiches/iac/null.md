---
mot: "NULL"
titre: "null"
niveau: 1
voir_aussi: [HCL]
docs:
  - titre: Documentation Terraform – Types et valeurs
    url: https://developer.hashicorp.com/terraform/language/expressions/types
defis:
  - affirmation: "Donner `null` à un argument provoque toujours une erreur."
    reponse: faux
    explication: "C'est comme si l'argument était omis : sa valeur par défaut s'applique, s'il en a une."
    phrase: "Croire que `null` provoque une erreur : l'argument est simplement ignoré."
  - affirmation: "`default = null` rend une variable facultative."
    reponse: vrai
    explication: "La variable a une valeur par défaut, qui signifie qu'elle n'est pas renseignée."
    phrase: "La valeur par défaut prend le relais."
---

## Définition

**null** représente **l'absence de valeur**. Un argument mis à `null` se comporte comme s'il n'était pas écrit.

## Analogie

Une case de formulaire laissée vide : la règle par défaut s'applique.

## En pratique

```hcl
variable "nom" {
  default = null # facultatif, sans valeur
}
```

## Pièges courants

- Confondre `null` avec la chaîne vide `""`, qui est bien une valeur.
- Croire que `null` provoque une erreur : l'argument est simplement ignoré.

## À retenir

- `null` veut dire « non renseigné ».
- La valeur par défaut prend le relais.
