---
mot: CODE
titre: Infrastructure as code
niveau: 1
voir_aussi: [VERSIONNER, RELECTURE, IMAGE]
docs:
  - titre: Documentation de Terraform – Introduction
    url: https://developer.hashicorp.com/terraform/intro
defis:
  - affirmation: "L'infrastructure as code consiste à documenter à la main ce qu'on a cliqué dans la console."
    reponse: faux
    explication: "Les fichiers sont exécutés par un outil, ils font foi."
    phrase: "Prendre une documentation pour de l'IaC : le code doit créer l'infrastructure."
  - affirmation: "Les fichiers d'infrastructure peuvent être relus et versionnés comme un programme."
    reponse: vrai
    explication: "Ce sont des fichiers texte dans Git."
    phrase: "L'infrastructure est décrite dans des fichiers versionnés."
---

## Définition

**Infrastructure as code** : on décrit serveurs et réseaux dans des **fichiers** qu'un outil exécute. On peut les **relire**, les **versionner** et les rejouer.

## Analogie

Une recette écrite : n'importe qui peut refaire le plat à l'identique.

## En pratique

```hcl
# ce fichier crée le stockage, pas un clic
resource "aws_s3_bucket" "logs" {
  bucket = "mon-equipe-logs"
}
```

## Pièges courants

- Prendre une documentation pour de l'IaC : le code doit créer l'infrastructure.
- Modifier à la main ce que le code gère : les deux divergent.

## À retenir

- L'infrastructure est décrite dans des fichiers versionnés.
- Relire, versionner, rejouer.
