---
mot: DENY
titre: Deny
niveau: 2
voir_aussi: [IAM, POLICY, SCP]
docs:
  - titre: AWS IAM – Évaluation des politiques
    url: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
defis:
  - affirmation: "Une autorisation peut annuler un refus explicite."
    reponse: faux
    explication: "Le refus explicite est prioritaire."
    phrase: "Croire qu'un `Allow` plus précis peut annuler un `Deny` : le refus gagne."
  - affirmation: "Sans aucune autorisation, l'accès est refusé."
    reponse: vrai
    explication: "C'est le refus implicite."
    phrase: "Le refus explicite gagne toujours."
---

## Définition

**`Deny`** est la valeur de `Effect` qui **interdit** une action. Un refus explicite **l'emporte sur toutes les autorisations** : c'est le garde-fou.

## Analogie

Un panneau « entrée interdite » : même avec une clé, on n'entre pas.

## En pratique

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Deny",
    "Action": "s3:DeleteBucket",
    "Resource": "*"
  }]
}
```

## Pièges courants

- Croire qu'un `Allow` plus précis peut annuler un `Deny` : le refus gagne.
- Croire qu'il faut un `Deny` pour tout : sans `Allow`, l'accès est déjà refusé.

## À retenir

- Le refus explicite gagne toujours.
- Sans autorisation, c'est déjà non.
