---
mot: STRING
titre: String
niveau: 2
voir_aussi: [HCL, TFVARS, VALIDATE]
docs:
  - titre: Documentation de Terraform – Types
    url: https://developer.hashicorp.com/terraform/language/expressions/types
defis:
  - affirmation: "En HCL, un texte peut s'écrire entre apostrophes simples."
    reponse: faux
    explication: "Seuls les guillemets doubles sont admis."
    phrase: "Écrire `'texte'` : HCL exige des guillemets doubles."
  - affirmation: "`type = string` limite une variable à un texte."
    reponse: vrai
    explication: "Une liste serait rejetée."
    phrase: "Déclarer le type attrape les erreurs tôt."
---

## Définition

Un **string** est **une valeur texte**, écrite entre guillemets doubles. C'est l'un des types de base de HCL.

## Analogie

Une étiquette : ce qui compte, ce sont les caractères écrits dessus.

## En pratique

```hcl
variable "region" {
  type    = string # une valeur texte
  default = "eu-west-3"
}
```

## Pièges courants

- Écrire `'texte'` : HCL exige des guillemets doubles.
- Compter sur la conversion automatique entre nombre et texte.

## À retenir

- Déclarer le type attrape les erreurs tôt.
- Insertion avec `${ ... }`.
