---
mot: INSTANCE
titre: Instance
niveau: 1
voir_aussi: [IMAGE, AMI, USERDATA]
docs:
  - titre: Registre Terraform – aws_instance
    url: https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/instance
defis:
  - affirmation: "Une instance arrêtée ne coûte plus rien du tout."
    reponse: faux
    explication: "Ses disques continuent d'être facturés."
    phrase: "Arrêter une instance et oublier ses disques : ils restent facturés."
  - affirmation: "Une instance EC2 démarre à partir d'une image appelée AMI."
    reponse: vrai
    explication: "L'AMI est son modèle."
    phrase: "Une instance est une machine virtuelle louée."
---

## Définition

Une **instance** est une **machine virtuelle** louée chez un fournisseur cloud. On choisit son **image** et sa **taille**, et on la détruit quand elle ne sert plus.

## Analogie

Une voiture de location : on choisit le modèle et on la rend après usage.

## En pratique

```hcl
resource "aws_instance" "web" {
  ami           = var.ami_id   # l'image de départ
  instance_type = "t3.micro"
}
```

## Pièges courants

- Arrêter une instance et oublier ses disques : ils restent facturés.
- Choisir une taille bien trop grande « au cas où ».

## À retenir

- Une instance est une machine virtuelle louée.
- Image + type de machine.
