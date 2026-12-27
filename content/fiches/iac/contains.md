---
mot: CONTAINS
titre: "contains"
niveau: 3
voir_aussi: [BASENAME]
docs:
  - titre: "Terraform – Fonction contains"
    url: https://developer.hashicorp.com/terraform/language/functions/contains
defis:
  - affirmation: "`contains` cherche un morceau dans une chaîne de caractères."
    reponse: faux
    explication: "Elle cherche un élément dans une liste ou un ensemble ; pour du texte : `strcontains`."
    phrase: "Lui passer une chaîne au lieu d'une liste."
  - affirmation: "`contains` est pratique dans un bloc `validation`."
    reponse: vrai
    explication: "Elle vérifie que la valeur fait partie des choix permis."
    phrase: "Elle répond vrai ou faux."
---

## Définition

**`contains`** dit si une **valeur figure** dans une liste ou un ensemble.

## Analogie

Vérifier qu'un nom est sur la liste des invités.

## En pratique

```hcl
validation {
  condition     = contains(["dev", "prod"], var.env)
  error_message = "env doit valoir dev ou prod."
}
```

## Pièges courants

- Lui passer une chaîne au lieu d'une liste.
- Inverser les arguments : la collection vient en premier.

## À retenir

- Elle répond vrai ou faux.
- Liste d'abord, valeur ensuite.
