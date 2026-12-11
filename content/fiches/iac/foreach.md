---
mot: FOREACH
titre: for_each
niveau: 2
voir_aussi: [BOUCLE, RESOURCE, MOVED]
docs:
  - titre: Documentation de Terraform – for_each
    url: https://developer.hashicorp.com/terraform/language/meta-arguments/for_each
defis:
  - affirmation: "for_each accepte une liste ordinaire."
    reponse: faux
    explication: "Il veut un ensemble ou une table."
    phrase: "Utiliser `count` sur une liste qui change : retirer le premier élément décale et recrée tous les autres."
  - affirmation: "Retirer un élément au milieu ne recrée pas les autres."
    reponse: vrai
    explication: "Chaque instance a une clé."
    phrase: "Retirer un élément ne touche pas aux autres."
---

## Définition

`for_each` crée **une instance par élément** d'un ensemble ou d'une table. Chaque instance est repérée par sa **clé** (`aws_s3_bucket.b["logs"]`), donc retirer un élément ne touche pas aux autres, contrairement à `count`.

## Analogie

Des casiers étiquetés au nom de chacun plutôt que numérotés.

## En pratique

```hcl
resource "aws_s3_bucket" "b" {
  for_each = toset(["logs", "sauvegardes"])
  bucket   = "exemple-${each.key}"
}
```

## Pièges courants

- Utiliser `count` sur une liste qui change : retirer le premier élément décale et recrée tous les autres.
- Prendre comme clé une valeur connue seulement après apply : le plan échoue.

## À retenir

- for_each crée une instance par clé.
- Retirer un élément ne touche pas aux autres.
