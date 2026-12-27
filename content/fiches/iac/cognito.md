---
mot: COGNITO
titre: "Amazon Cognito"
niveau: 3
voir_aussi: [IAM, ARN]
docs:
  - titre: "Amazon Cognito – Présentation"
    url: https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html
defis:
  - affirmation: "Cognito sert à donner des droits aux administrateurs du compte AWS."
    reponse: faux
    explication: "Il gère les utilisateurs d'une application ; les droits du compte relèvent d'IAM."
    phrase: "Confondre les utilisateurs de l'application et les identités IAM."
  - affirmation: "Un user pool gère l'inscription et la connexion."
    reponse: vrai
    explication: "C'est un annuaire d'utilisateurs avec authentification."
    phrase: "Le user pool authentifie."
---

## Définition

**Cognito** **gère les utilisateurs d'une application** : inscription, connexion, jetons.

## Analogie

Le guichet d'accueil d'une salle de sport : il crée les cartes et les vérifie.

## En pratique

```hcl
resource "aws_cognito_user_pool" "clients" {
  name = "clients"
}
```

## Pièges courants

- Confondre les utilisateurs de l'application et les identités IAM.
- Mélanger user pool (connexion) et identity pool (accès AWS).

## À retenir

- Le user pool authentifie.
- IAM pour le compte, Cognito pour l'application.
