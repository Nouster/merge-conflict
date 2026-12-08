---
mot: INFRA
titre: Infrastructure as Code
niveau: 3
voir_aussi: [ENVIRONNEMENT, SERVEUR, KUBERNETES]
docs:
  - titre: HashiCorp – What is Terraform?
    url: https://developer.hashicorp.com/terraform/intro
defis:
  - affirmation: "Modifier l'infrastructure dans la console garde le code à jour."
    reponse: faux
    explication: "Le code ne décrit plus la réalité."
    phrase: "Modifier l'infrastructure à la main dans la console : le code ne décrit plus la réalité."
  - affirmation: "On relit le plan avant de l'appliquer."
    reponse: vrai
    explication: "Pour voir ce qui va changer."
    phrase: "Plan relu, puis appliqué."
---

## Définition

L'**Infrastructure as Code** (IaC) décrit serveurs, réseaux, bases de données et droits dans des **fichiers versionnés**, appliqués par un outil (Terraform, Ansible, Pulumi). On relit les changements en pull request, on recrée un environnement à l'identique, et l'historique Git dit qui a changé quoi.

## Analogie

Une recette écrite plutôt qu'un cuisinier qui improvise : n'importe qui peut refaire le plat, et on voit tout de suite ce qui a changé entre deux versions.

## En pratique

```bash
terraform init
terraform plan -out plan.tfplan     # ce qui va changer, à relire
terraform apply plan.tfplan         # appliquer exactement ce plan
git log -- infra/                   # qui a changé l'infrastructure, et quand
```

## Pièges courants

- Modifier l'infrastructure à la main dans la console : le code ne décrit plus la réalité.
- Appliquer sans relire le plan.
- Mettre des secrets en clair dans les fichiers.

## À retenir

- L'infrastructure décrite dans des fichiers versionnés.
- Plan relu, puis appliqué.
- Recréable à l'identique.
