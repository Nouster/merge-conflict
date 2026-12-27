---
mot: OBJECT
titre: object
niveau: 2
voir_aussi: [SET]
docs:
  - titre: Documentation de Terraform – Contraintes de type
    url: https://developer.hashicorp.com/terraform/language/expressions/type-constraints
defis:
  - affirmation: "Un object Terraform impose le même type à tous ses attributs."
    reponse: faux
    explication: "Chaque attribut a son type ; c'est map qui en impose un seul."
    phrase: "Le confondre avec map, dont les valeurs ont toutes le même type."
  - affirmation: "Un attribut d'object peut être déclaré optionnel."
    reponse: vrai
    explication: "On utilise le modificateur optional."
    phrase: "Le modificateur optional rend un attribut facultatif."
---

## Définition

**`object`** est un type à **attributs nommés, chacun avec son propre type**. Il décrit une structure précise et fait échouer le plan si la valeur ne la respecte pas.

## Analogie

Un formulaire dont chaque case attend une chose précise : un nom, un âge, une date.

## En pratique

```hcl
variable "serveur" {
  type = object({
    nom   = string
    ports = optional(list(number), [80])
  })
}
```

## Pièges courants

- Le confondre avec map, dont les valeurs ont toutes le même type.
- Croire qu'un attribut en trop est gardé : il est écarté à la conversion.

## À retenir

- Le modificateur optional rend un attribut facultatif.
- Chaque attribut a son propre type.
