---
mot: EBS
titre: "Amazon EBS"
niveau: 2
voir_aussi: [PROVIDER, RESOURCE, BUCKET]
docs:
  - titre: "AWS – Amazon EBS"
    url: https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html
defis:
  - affirmation: "Un volume EBS s'attache à une instance de n'importe quelle zone."
    reponse: faux
    explication: "Instance et volume doivent être dans la même zone de disponibilité."
    phrase: "Le confondre avec S3, qui stocke des objets et ne se monte pas comme un disque."
  - affirmation: "Un volume EBS peut survivre à l'arrêt de son instance."
    reponse: vrai
    explication: "C'est un disque séparé de la machine."
    phrase: "Les données restent quand la machine s'arrête."
---

## Définition

**EBS** fournit des **disques en mode bloc** que l'on attache aux instances EC2. Les données restent quand la machine s'arrête.

## Analogie

Un disque dur externe que l'on branche sur un ordinateur, puis sur un autre.

## En pratique

```hcl
resource "aws_ebs_volume" "data" {
  availability_zone = "eu-west-3a"  # même zone que l'instance
  size              = 20
}
```

## Pièges courants

- Le confondre avec S3, qui stocke des objets et ne se monte pas comme un disque.
- Croire le disque racine conservé à la résiliation : souvent, il est supprimé.

## À retenir

- Disque bloc pour EC2.
- Lié à une zone ; snapshot pour le déplacer.
