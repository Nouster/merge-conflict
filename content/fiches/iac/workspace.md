---
mot: WORKSPACE
titre: Workspace Terraform
niveau: 2
voir_aussi: [STATE, BACKEND, TFVARS]
docs:
  - titre: Documentation de Terraform – Workspaces
    url: https://developer.hashicorp.com/terraform/cli/workspaces
defis:
  - affirmation: "Un workspace a son propre code."
    reponse: faux
    explication: "Il a son propre état."
    phrase: "Oublier dans quel workspace on est et appliquer en production."
  - affirmation: "`terraform.workspace` donne le nom du workspace courant."
    reponse: vrai
    explication: "Utile pour nommer."
    phrase: "Toujours vérifier le workspace courant avant d'appliquer."
---

## Définition

Un **workspace** est un **état séparé** pour le même code et le même backend. `terraform workspace new staging` crée un deuxième état, qu'on sélectionne avant `apply`. HashiCorp les déconseille pour isoler des environnements aux droits très différents.

## Analogie

Plusieurs carnets de notes pour la même recette : un par cuisine.

## En pratique

```bash
terraform workspace new staging
terraform workspace select staging
terraform workspace list
```

## Pièges courants

- Oublier dans quel workspace on est et appliquer en production.
- S'en servir pour isoler prod et test qui doivent avoir des droits différents.

## À retenir

- Même code, un état par workspace.
- Toujours vérifier le workspace courant avant d'appliquer.
