---
mot: LAMBDA
titre: AWS Lambda
niveau: 3
voir_aussi: [CLOUD, IAM]
docs:
  - titre: Documentation AWS Lambda
    url: https://docs.aws.amazon.com/lambda/latest/dg/welcome.html
defis:
  - affirmation: "Une fonction Lambda peut tourner sans limite de durée."
    reponse: faux
    explication: "Une exécution est limitée à 15 minutes."
    phrase: "Lui confier un traitement de plusieurs heures : l'exécution est coupée à 15 minutes."
  - affirmation: "Avec Lambda, on n'administre aucun serveur."
    reponse: vrai
    explication: "AWS fournit et met à l'échelle l'environnement d'exécution."
    phrase: "Du code, un déclencheur, aucun serveur à gérer."
---

## Définition

**Lambda** est le service **sans serveur** d'AWS : on dépose une fonction, et elle s'exécute **quand un événement** arrive. On paie à l'usage.

## Analogie

Une lumière à détecteur : elle ne s'allume que quand quelqu'un passe.

## En pratique

```hcl
resource "aws_lambda_function" "resize" {
  function_name = "resize"
  role          = aws_iam_role.fn.arn
  runtime       = "python3.12"
  handler       = "app.handler"  # fonction appelée
  filename      = "app.zip"
}
```

## Pièges courants

- Lui confier un traitement de plusieurs heures : l'exécution est coupée à 15 minutes.
- Oublier les droits du rôle d'exécution : la fonction reçoit `AccessDenied`.

## À retenir

- Du code, un déclencheur, aucun serveur à gérer.
- 15 minutes maximum par exécution.
