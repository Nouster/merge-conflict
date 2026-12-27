---
mot: EACH
titre: each
niveau: 2
voir_aussi: [FOREACH, LIST, RESOURCE]
docs:
  - titre: "Documentation Terraform – for_each"
    url: https://developer.hashicorp.com/terraform/language/meta-arguments/for_each
defis:
  - affirmation: "L'objet `each` existe dans toute ressource."
    reponse: faux
    explication: "Il n'existe que dans les blocs qui utilisent `for_each`."
    phrase: "Utiliser `each` avec `count` : là, c'est `count.index`."
  - affirmation: "`each.key` et `each.value` décrivent l'élément courant de `for_each`."
    reponse: vrai
    explication: "Chaque instance a les siens."
    phrase: "`each.key` et `each.value` : l'élément courant."
---

## Définition

**`each`** est l'objet qui donne la **clé et la valeur courantes** d'un `for_each`, pour configurer chaque instance différemment.

## Analogie

L'étiquette de chaque colis d'une série : même carton, nom et contenu différents.

## En pratique

```hcl
resource "aws_s3_bucket" "site" {
  for_each = { blog = "demo-blog", doc = "demo-doc" }
  bucket   = each.value               # valeur courante
  tags     = { Name = each.key }      # clé courante
}
```

## Pièges courants

- Utiliser `each` avec `count` : là, c'est `count.index`.
- Croire que la valeur d'un ensemble diffère de sa clé : elles sont identiques.

## À retenir

- `each.key` et `each.value` : l'élément courant.
- Réservé à `for_each`.
