---
mot: PACKER
titre: Packer
niveau: 3
voir_aussi: [BAKE, AMI, REMPLACER]
docs:
  - titre: Documentation de Packer
    url: https://developer.hashicorp.com/packer/docs
defis:
  - affirmation: "Packer crée les serveurs de production."
    reponse: faux
    explication: "Il fabrique des images."
    phrase: "Laisser des clés ou des mots de passe dans l'image : chaque machine les embarque."
  - affirmation: "Packer peut lancer Ansible pendant la construction d'une image."
    reponse: vrai
    explication: "Pour la configurer."
    phrase: "Il peut configurer l'image avec Ansible ou des scripts."
---

## Définition

**Packer** (HashiCorp) **fabrique des images** de machines : il démarre une machine temporaire, la configure (scripts, Ansible), puis l'enregistre comme image (AMI, image Azure, image Docker). Terraform déploie ensuite cette image.

## Analogie

Un moule à gaufres : on prépare le moule une fois, puis chaque gaufre sort identique.

## En pratique

```hcl
source "amazon-ebs" "ubuntu" {
  ami_name      = "web-2-5"
  instance_type = "t3.micro"
  region        = "eu-west-3"
  source_ami    = "ami-0abc123"
  ssh_username  = "ubuntu"
}

build {
  sources = ["source.amazon-ebs.ubuntu"]
}
```

## Pièges courants

- Laisser des clés ou des mots de passe dans l'image : chaque machine les embarque.
- Reconstruire l'image à la main au lieu de le faire en CI.

## À retenir

- Packer fabrique des images de machines.
- Il peut configurer l'image avec Ansible ou des scripts.
