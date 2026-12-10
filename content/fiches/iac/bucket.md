---
mot: BUCKET
titre: Bucket
niveau: 1
voir_aussi: [RESOURCE, CLOUD, BACKEND]
docs:
  - titre: Documentation d'AWS – Buckets S3
    url: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingBucket.html
defis:
  - affirmation: "Un bucket S3 est un disque dur attaché à une machine."
    reponse: faux
    explication: "C'est un stockage d'objets par API."
    phrase: "Le rendre public par erreur : c'est une des fuites de données les plus fréquentes."
  - affirmation: "Le nom d'un bucket S3 est unique dans le monde entier."
    reponse: vrai
    explication: "Pas seulement dans ton compte."
    phrase: "Son nom est unique dans le monde entier."
---

## Définition

Un **bucket** est un conteneur de fichiers dans un **stockage objet** (S3, Google Cloud Storage, Scaleway). On y range des objets accessibles par API : sauvegardes, journaux, images, et même l'état de Terraform.

## Analogie

Un casier de consigne : on y dépose et reprend des colis par numéro.

## En pratique

```hcl
resource "aws_s3_bucket" "sauvegardes" {
  bucket = "sauvegardes-exemple-2026"
}
```

## Pièges courants

- Le rendre public par erreur : c'est une des fuites de données les plus fréquentes.
- Choisir un nom déjà pris ailleurs dans le monde : la création échoue.

## À retenir

- Un bucket stocke des objets, accessibles par API.
- Son nom est unique dans le monde entier.
