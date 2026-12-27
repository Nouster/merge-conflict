---
mot: ARN
titre: "ARN"
niveau: 3
voir_aussi: [IAM, AMI]
docs:
  - titre: "AWS – Identifiants ARN"
    url: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html
defis:
  - affirmation: "Un ARN contient toujours une région et un numéro de compte."
    reponse: faux
    explication: "Certains, comme ceux des buckets S3, laissent ces champs vides."
    phrase: "Supposer que tous les ARN ont la même forme."
  - affirmation: "Une politique IAM désigne souvent ses ressources par leur ARN."
    reponse: vrai
    explication: "Le champ `Resource` attend ces identifiants."
    phrase: "Un ARN désigne une ressource sans ambiguïté."
---

## Définition

Un **ARN** (Amazon Resource Name) **identifie de façon unique** une ressource AWS. Les politiques s'en servent pour dire sur quoi porte un droit.

## Analogie

Une adresse postale complète : pays, ville, rue, numéro.

## En pratique

```hcl
output "arn_logs" {
  # arn:aws:s3:::mes-logs
  value = aws_s3_bucket.logs.arn
}
```

## Pièges courants

- Supposer que tous les ARN ont la même forme.
- Écrire l'ARN du bucket quand le droit porte sur ses objets (`/*`).

## À retenir

- Un ARN désigne une ressource sans ambiguïté.
- Les politiques IAM le citent.
