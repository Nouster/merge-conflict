---
mot: ACCOUNT
titre: "Compte AWS (account)"
niveau: 1
voir_aussi: [FACTURE, IAM, LANDINGZONE]
docs:
  - titre: "AWS – Organiser avec plusieurs comptes"
    url: https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/organizing-your-aws-environment.html
defis:
  - affirmation: "Un compte AWS correspond à une seule personne."
    reponse: faux
    explication: "C'est un espace de ressources, partagé par des utilisateurs et des rôles."
    phrase: "Confondre compte et utilisateur : un compte contient des identités et des ressources."
  - affirmation: "Des comptes séparés isolent la production des tests."
    reponse: vrai
    explication: "Droits et ressources sont cloisonnés par défaut."
    phrase: "Le compte est une frontière d'isolation."
---

## Définition

Un **account** AWS est un **espace isolé** qui contient des ressources et des droits. Sa consommation est **facturée** et suivie à part.

## Analogie

Un appartement avec son compteur : ce qui s'y passe ne déborde pas chez le voisin.

## En pratique

```hcl
data "aws_caller_identity" "me" {
}

output "id" {
  value = data.aws_caller_identity.me.account_id # compte
}
```

## Pièges courants

- Confondre compte et utilisateur : un compte contient des identités et des ressources.
- Tout mettre dans un seul compte.

## À retenir

- Le compte est une frontière d'isolation.
- Un par environnement, souvent.
