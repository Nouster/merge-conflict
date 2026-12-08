---
mot: BACKEND
titre: Backend
niveau: 3
voir_aussi: [STATE, TERRAFORM, LOCK]
docs:
  - titre: Terraform – Les backends
    url: https://developer.hashicorp.com/terraform/language/backend
defis:
  - affirmation: "Changer de backend copie l'état tout seul."
    reponse: faux
    explication: "Il faut lancer `terraform init -migrate-state`."
    phrase: "Changer de backend sans `terraform init -migrate-state` : l'ancien état n'est pas copié."
  - affirmation: "Un backend distant permet à toute l'équipe de partager le même état."
    reponse: vrai
    explication: "Chacun voit les mêmes ressources."
    phrase: "Un backend distant partage l'état entre toute l'équipe."
---

## Définition

Un **backend** dit **où Terraform range son état** : en local par défaut, dans un bucket ou un service distant pour une équipe. Un backend distant **partage** l'état et gère souvent le **verrouillage**.

## Analogie

L'armoire commune d'un cabinet : tout le monde y range ses dossiers au même endroit, plutôt que dans son tiroir.

## En pratique

```hcl
terraform {
  backend "s3" {
    bucket = "tfstate-equipe"
    key    = "prod/terraform.tfstate"
    region = "eu-west-3"
  }
}
```

## Pièges courants

- Garder l'état en local dans une équipe : chacun a sa version et les ressources sont créées en double.
- Changer de backend sans `terraform init -migrate-state` : l'ancien état n'est pas copié.

## À retenir

- Un backend distant partage l'état entre toute l'équipe.
- Beaucoup gèrent le verrouillage.
