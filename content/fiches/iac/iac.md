---
mot: IAC
titre: "Infrastructure as Code (IaC)"
niveau: 1
voir_aussi: [TERRAFORM, VERSIONNER]
docs:
  - titre: "HashiCorp – Qu'est-ce que Terraform ?"
    url: https://developer.hashicorp.com/terraform/intro
defis:
  - affirmation: "L'IaC consiste à noter dans un document les clics faits dans la console."
    reponse: faux
    explication: "Le code est exécuté par un outil qui crée l'infrastructure."
    phrase: "Confondre documentation et IaC : ici, le code est exécuté."
  - affirmation: "Avec l'IaC, une infrastructure peut être recréée à partir de fichiers."
    reponse: vrai
    explication: "Les fichiers décrivent ce qui doit exister."
    phrase: "Le code permet de reconstruire."
---

## Définition

L'**IaC** consiste à **décrire son infrastructure dans du code**. On la relit, la versionne et la rejoue au lieu de cliquer.

## Analogie

Une recette écrite : n'importe qui peut refaire le même plat.

## En pratique

```hcl
resource "aws_s3_bucket" "logs" {
  bucket = "demo-logs-1234" # décrit dans le code
}
```

## Pièges courants

- Confondre documentation et IaC : ici, le code est exécuté.
- Continuer à modifier à la main ce que le code gère.

## À retenir

- Le code permet de reconstruire.
- On la relit et la rejoue.
