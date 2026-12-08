---
mot: PROVISIONING
titre: Provisioning
niveau: 1
voir_aussi: [TERRAFORM, CLOUD, CONFIGURATION]
docs:
  - titre: Introduction à Terraform
    url: https://developer.hashicorp.com/terraform/intro
defis:
  - affirmation: "Le provisioning installe les logiciels sur une machine déjà en place."
    reponse: faux
    explication: "C'est la configuration ; le provisioning crée la machine."
    phrase: "Mélanger création et configuration : Terraform crée la machine, Ansible installe nginx dessus."
  - affirmation: "Le provisioning crée les ressources, la configuration les règle ensuite."
    reponse: vrai
    explication: "Dans cet ordre."
    phrase: "Créer avant de configurer."
---

## Définition

Le **provisioning** consiste à **créer** les ressources nécessaires (machines, réseau, stockage) avant de s'en servir. Il précède la **configuration** : d'abord la machine existe, ensuite on y installe ce qu'il faut.

## Analogie

Louer un local, puis l'aménager : le provisioning, c'est signer le bail.

## En pratique

```hcl
resource "aws_instance" "web" {
  ami           = "ami-0abc1234"
  instance_type = "t3.micro"
}
```

## Pièges courants

- Mélanger création et configuration : Terraform crée la machine, Ansible installe nginx dessus.
- Créer à la main dans la console : personne ne saura recréer la même chose.

## À retenir

- Créer avant de configurer.
- En code, c'est reproductible.
