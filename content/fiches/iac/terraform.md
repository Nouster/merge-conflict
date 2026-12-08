---
mot: TERRAFORM
titre: Terraform
niveau: 1
voir_aussi: [PROVISIONING, HCL, CLOUD]
docs:
  - titre: Introduction à Terraform
    url: https://developer.hashicorp.com/terraform/intro
defis:
  - affirmation: "Terraform sert surtout à configurer les logiciels à l'intérieur d'une machine."
    reponse: faux
    explication: "Il crée les ressources ; la configuration interne est le rôle d'un outil comme Ansible."
    phrase: "Le prendre pour un outil de configuration de machines : il crée les ressources, Ansible configure ce qu'il y a dedans."
  - affirmation: "Terraform décrit l'infrastructure dans des fichiers `.tf`."
    reponse: vrai
    explication: "Puis il applique la différence avec l'existant."
    phrase: "Décrit dans des fichiers `.tf`, appliqué avec `init`, `plan`, `apply`."
---

## Définition

**Terraform** crée et modifie l'**infrastructure** (serveurs, réseaux, bases) chez un fournisseur cloud à partir de fichiers `.tf`. Il compare ce qui est décrit avec ce qui existe, puis applique la différence.

## Analogie

Un architecte qui lit les plans et fait construire ce qui manque, sans démolir ce qui est déjà conforme.

## En pratique

```bash
terraform init
terraform plan
terraform apply
```

## Pièges courants

- Le prendre pour un outil de configuration de machines : il crée les ressources, Ansible configure ce qu'il y a dedans.
- Lancer `apply` sans lire le plan : une ressource peut être supprimée sans qu'on s'y attende.

## À retenir

- Il crée l'infrastructure.
- Décrit dans des fichiers `.tf`, appliqué avec `init`, `plan`, `apply`.
