---
mot: TERRAGRUNT
titre: Terragrunt
niveau: 3
voir_aussi: [BACKEND, DOSSIER, MODULE]
docs:
  - titre: Documentation de Terragrunt
    url: https://terragrunt.gruntwork.io/docs/
defis:
  - affirmation: "Terragrunt remplace Terraform."
    reponse: faux
    explication: "Il le pilote."
    phrase: "Ajouter Terragrunt à un petit projet qui n'a qu'un environnement."
  - affirmation: "Terragrunt peut déployer plusieurs modules dans l'ordre de leurs dépendances."
    reponse: vrai
    explication: "Avec `run-all`."
    phrase: "`run-all` suit l'ordre des dépendances."
---

## Définition

**Terragrunt** est une surcouche de Terraform (et OpenTofu) qui évite la **répétition** entre environnements : configuration du backend et variables communes écrites une seule fois, puis héritées par chaque dossier. `run-all` déploie plusieurs modules dans le bon ordre.

## Analogie

Un chef d'orchestre : il ne joue d'aucun instrument mais coordonne tout le monde.

## En pratique

```hcl
include "root" {
  path = find_in_parent_folders()
}

terraform {
  source = "../../modules/web"
}

inputs = {
  taille = "t3.small"
}
```

## Pièges courants

- Ajouter Terragrunt à un petit projet qui n'a qu'un environnement.
- Lancer `run-all apply` sans lire les plans de chaque module.

## À retenir

- Terragrunt évite la répétition entre environnements.
- `run-all` suit l'ordre des dépendances.
