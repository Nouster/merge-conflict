---
mot: SPLAT
titre: "Splat `[*]`"
niveau: 2
voir_aussi: [FOREACH, HCL]
docs:
  - titre: Documentation de Terraform – Splat
    url: https://developer.hashicorp.com/terraform/language/expressions/splat
defis:
  - affirmation: "`[*]` s'applique directement à une ressource créée avec `for_each`."
    reponse: faux
    explication: "C'est une map : passer par `values()`."
    phrase: "L'employer tel quel avec `for_each`."
  - affirmation: "`a[*].id` équivaut à `[for x in a : x.id]`."
    reponse: vrai
    explication: "C'est un raccourci."
    phrase: "Un raccourci d'une boucle `for`."
---

## Définition

L'expression **splat** `[*]` **extrait un attribut de tous les éléments** d'une liste.

## Analogie

Demander à toute une rangée de lever son badge d'un seul geste.

## En pratique

```hcl
output "ids" {
  value = aws_instance.web[*].id # tous les identifiants
}
```

## Pièges courants

- L'employer tel quel avec `for_each`.
- Écrire `web.id` sur une ressource avec `count` : il faut un index ou `[*]`.

## À retenir

- Un raccourci d'une boucle `for`.
- Le résultat est une liste.
