---
mot: ALLTRUE
titre: Fonction alltrue
niveau: 3
voir_aussi: [DRYRUN, APPROBATION]
docs:
  - titre: "Terraform – alltrue"
    url: https://developer.hashicorp.com/terraform/language/functions/alltrue
defis:
  - affirmation: "`alltrue([])` renvoie `false`."
    reponse: faux
    explication: "Une liste vide donne `true`."
    phrase: "Liste vide : `alltrue` est vrai."
  - affirmation: "`alltrue` sert souvent dans un bloc `validation`."
    reponse: vrai
    explication: "Avec une expression `for`, on contrôle chaque élément."
    phrase: "Un seul élément faux fait échouer."
---

## Définition

**alltrue** est une fonction Terraform qui renvoie `true` seulement si **tous les éléments** d'une collection sont vrais.

## Analogie

Un contrôle avant décollage : une seule case non cochée bloque tout.

## En pratique

```hcl
variable "ports" {
  type = list(number)
  validation {
    condition     = alltrue([for p in var.ports : p > 0])
    error_message = "Ports positifs uniquement."
  }
}
```

## Pièges courants

- Oublier le cas de la liste vide.
- La confondre avec `anytrue`.

## À retenir

- Liste vide : `alltrue` est vrai.
- Un seul élément faux fait échouer.
