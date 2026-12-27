---
mot: EFFECT
titre: Effect (IAM)
niveau: 2
voir_aussi: [IAM, POLICY, SCP]
docs:
  - titre: Documentation d'AWS – Élément Effect
    url: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_effect.html
defis:
  - affirmation: "Une autorisation explicite l'emporte sur un refus explicite."
    reponse: faux
    explication: "C'est l'inverse : le refus gagne toujours."
    phrase: "Croire qu'un `Allow` peut annuler un `Deny` : le refus gagne."
  - affirmation: "Sans aucune règle qui autorise, l'action est refusée."
    reponse: vrai
    explication: "IAM refuse par défaut."
    phrase: "Tout est refusé par défaut."
---

## Définition

**Effect** est le champ d'une règle IAM qui dit si elle **autorise (`Allow`) ou refuse (`Deny`)**. Les actions et ressources visées sont dans d'autres champs.

## Analogie

Le feu d'un passage : vert ou rouge. Ici, un seul rouge l'emporte sur tous les verts.

## En pratique

```hcl
data "aws_iam_policy_document" "p" {
  statement {
    effect    = "Deny" # ou "Allow"
    actions   = ["s3:DeleteBucket"]
    resources = ["*"]
  }
}
```

## Pièges courants

- Croire qu'un `Allow` peut annuler un `Deny` : le refus gagne.
- Oublier que `effect` vaut `Allow` par défaut dans ce document Terraform.

## À retenir

- Tout est refusé par défaut.
- Un `Deny` l'emporte toujours.
