---
mot: UNKNOWN
titre: Valeur unknown
niveau: 3
voir_aussi: [PLAN, APPLY, FOREACH, DEPENDSON]
docs:
  - titre: Documentation Terraform – Valeurs inconnues au plan
    url: https://developer.hashicorp.com/terraform/language/expressions/references
defis:
  - affirmation: "`for_each` accepte sans problème des clés connues seulement après l'apply."
    reponse: faux
    explication: "Les clés doivent être connues dès le plan."
    phrase: "Piloter `count` ou `for_each` par une valeur inconnue : le plan échoue."
  - affirmation: "Le plan affiche `(known after apply)` pour une valeur pas encore connue."
    reponse: vrai
    explication: "Elle sera fixée quand la ressource existera."
    phrase: "`(known after apply)` : valeur encore inconnue."
---

## Définition

Une valeur **unknown** est une valeur que Terraform **ne connaîtra qu'après l'apply**, comme l'identifiant d'une ressource à créer.

## Analogie

Le numéro d'un colis : on sait qu'il existera, pas encore lequel.

## En pratique

```hcl
output "ip" {
  # au plan : (known after apply)
  value = aws_instance.web.public_ip
}
```

## Pièges courants

- Piloter `count` ou `for_each` par une valeur inconnue : le plan échoue.
- La croire vide ou nulle : elle existe, mais n'est pas encore calculée.

## À retenir

- `(known after apply)` : valeur encore inconnue.
- `count` et `for_each` veulent du connu.
