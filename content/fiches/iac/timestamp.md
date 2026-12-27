---
mot: TIMESTAMP
titre: timestamp
niveau: 2
voir_aussi: [SUBSTR]
docs:
  - titre: Documentation de Terraform – timestamp
    url: https://developer.hashicorp.com/terraform/language/functions/timestamp
defis:
  - affirmation: "timestamp renvoie toujours la même valeur d'une exécution à l'autre."
    reponse: faux
    explication: "La valeur change à chaque exécution."
    phrase: "La croire stable : elle change à chaque fois."
  - affirmation: "timestamp renvoie une date au format RFC 3339."
    reponse: vrai
    explication: "Elle est exprimée en UTC."
    phrase: "Le résultat est une date UTC au format RFC 3339."
---

## Définition

**`timestamp`** renvoie **la date et l'heure courantes**, en UTC. Sa valeur n'est connue qu'à l'apply et change à chaque fois, ce qui peut créer des changements sans fin.

## Analogie

Un tampon dateur : chaque coup imprime une date différente.

## En pratique

```hcl
resource "terraform_data" "d" {
  input = timestamp()   # change à chaque apply
}
```

## Pièges courants

- La croire stable : elle change à chaque fois.
- Attendre l'heure locale : le résultat est en UTC.

## À retenir

- Le résultat est une date UTC au format RFC 3339.
- Elle change à chaque exécution.
