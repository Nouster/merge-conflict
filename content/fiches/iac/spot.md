---
mot: SPOT
titre: Instance Spot
niveau: 3
voir_aussi: [ENI, EFS]
docs:
  - titre: "AWS – Instances Spot"
    url: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html
defis:
  - affirmation: "Une instance Spot ne peut jamais être interrompue."
    reponse: faux
    explication: "AWS peut la reprendre quand il a besoin de la capacité."
    phrase: "Une Spot peut disparaître à tout moment."
  - affirmation: "AWS prévient deux minutes avant d'interrompre une instance Spot."
    reponse: vrai
    explication: "Ce délai permet de sauvegarder et de drainer."
    phrase: "Deux minutes pour réagir."
---

## Définition

Une instance **Spot** utilise la **capacité inoccupée** du fournisseur, avec une forte remise, mais il peut la reprendre.

## Analogie

Un billet d'avion en liste d'attente : moins cher, sans garantie de garder sa place.

## En pratique

```hcl
resource "aws_instance" "worker" {
  ami           = var.ami
  instance_type = "t3.large"
  instance_market_options {
    market_type = "spot"   # prix réduit
  }
}
```

## Pièges courants

- Y héberger une base de données unique.
- Ignorer l'avis d'interruption.

## À retenir

- Une Spot peut disparaître à tout moment.
- Deux minutes pour réagir.
