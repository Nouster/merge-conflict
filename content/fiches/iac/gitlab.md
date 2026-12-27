---
mot: GITLAB
titre: GitLab
niveau: 2
voir_aussi: [GITOPS, STATE]
docs:
  - titre: Documentation de GitLab – État Terraform
    url: https://docs.gitlab.com/ee/user/infrastructure/iac/terraform_state.html
defis:
  - affirmation: "GitLab et Git désignent le même outil."
    reponse: faux
    explication: "GitLab est une plateforme qui utilise Git."
    phrase: "Confondre Git et GitLab : GitLab est un service construit autour de Git."
  - affirmation: "GitLab peut héberger un état Terraform."
    reponse: vrai
    explication: "Via un backend `http`."
    phrase: "Une forge autour de Git."
---

## Définition

**GitLab** est une **forge** : dépôts Git, revues et pipelines CI. Elle peut aussi **héberger l'état Terraform**, pour le partager en sécurité.

## Analogie

Un atelier partagé qui range à la fois les plans, les outils et le registre du chantier.

## En pratique

```hcl
terraform {
  # réglé par la CI ou `init -backend-config`
  backend "http" {
  }
}
```

## Pièges courants

- Confondre Git et GitLab : GitLab est un service construit autour de Git.
- Commiter `terraform.tfstate` dans le dépôt au lieu d'utiliser l'état géré.

## À retenir

- Une forge autour de Git.
- Elle propose un état Terraform géré.
