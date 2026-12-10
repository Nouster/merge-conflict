---
mot: SCP
titre: Service Control Policy
niveau: 3
voir_aussi: [IAM, LANDINGZONE, GOUVERNANCE]
docs:
  - titre: Documentation d'AWS – Service control policies
    url: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
defis:
  - affirmation: "Une SCP donne des droits aux utilisateurs."
    reponse: faux
    explication: "Elle fixe un plafond."
    phrase: "Interdire une région sans exception pour les services globaux : la console se casse."
  - affirmation: "Même l'administrateur d'un compte ne peut pas dépasser une SCP."
    reponse: vrai
    explication: "Elle vient de l'organisation."
    phrase: "Même un administrateur ne peut pas la dépasser."
---

## Définition

Une **SCP** (Service Control Policy) fixe un **plafond de droits** pour des comptes entiers d'une organisation AWS. Elle n'accorde rien : elle **limite** ce que les politiques IAM peuvent permettre, même à un administrateur. Exemple : interdire toute région hors d'Europe.

## Analogie

Le règlement de copropriété : même le propriétaire ne peut pas abattre un mur porteur.

## En pratique

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Deny",
      "Action": "*",
      "Resource": "*",
      "Condition": {
        "StringNotLike": { "aws:RequestedRegion": ["eu-*"] }
      }
    }
  ]
}
```

## Pièges courants

- Interdire une région sans exception pour les services globaux : la console se casse.
- Croire qu'une SCP donne des droits.

## À retenir

- Une SCP plafonne les droits d'un compte entier.
- Même un administrateur ne peut pas la dépasser.
