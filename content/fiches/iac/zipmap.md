---
mot: ZIPMAP
titre: zipmap
niveau: 2
voir_aussi: [INDEX, COMBINE]
docs:
  - titre: Documentation de Terraform – zipmap
    url: https://developer.hashicorp.com/terraform/language/functions/zipmap
defis:
  - affirmation: "zipmap accepte deux listes de longueurs différentes."
    reponse: faux
    explication: "Les deux listes doivent avoir la même longueur."
    phrase: "Donner des listes inégales : zipmap échoue."
  - affirmation: "zipmap construit une map à partir d'une liste de clés et d'une liste de valeurs."
    reponse: vrai
    explication: "Il associe les éléments de même rang."
    phrase: "zipmap marie clés et valeurs, rang par rang."
---

## Définition

**`zipmap`** **construit une map** à partir d'une liste de clés et d'une liste de valeurs, associées rang par rang. C'est pratique pour présenter des sorties lisibles.

## Analogie

Une fermeture éclair : chaque dent d'un côté s'accroche à celle d'en face.

## En pratique

```hcl
locals {
  ids = aws_instance.web[*].id
  ips = aws_instance.web[*].private_ip
}

output "ips" {
  value = zipmap(local.ids, local.ips)
}
```

## Pièges courants

- Donner des listes inégales : zipmap échoue.
- Répéter une clé : seule la dernière valeur est gardée.

## À retenir

- zipmap marie clés et valeurs, rang par rang.
- Même longueur obligatoire.
