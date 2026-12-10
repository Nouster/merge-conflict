---
mot: DOSSIER
titre: Un dossier par environnement
niveau: 3
voir_aussi: [WORKSPACE, STAGING, ROOT]
docs:
  - titre: "Documentation de Terraform – Workspaces : quand ne pas les utiliser"
    url: https://developer.hashicorp.com/terraform/cli/workspaces#when-not-to-use-multiple-workspaces
defis:
  - affirmation: "Un dossier par environnement oblige à copier tout le code."
    reponse: faux
    explication: "Chaque dossier appelle les mêmes modules."
    phrase: "Copier le code des modules dans chaque dossier : ils divergent."
  - affirmation: "Avec un dossier par environnement, chacun peut avoir son backend et ses droits."
    reponse: vrai
    explication: "Une isolation plus forte."
    phrase: "Les dossiers appellent les mêmes modules."
---

## Définition

Séparer les environnements par **dossier** (`envs/dev`, `envs/prod`) donne à chacun son propre module racine, son **état**, son **backend** et ses **droits**. Les dossiers restent petits : ils appellent les mêmes modules avec des valeurs différentes.

## Analogie

Un classeur par client plutôt qu'un seul classeur avec des intercalaires.

## En pratique

```bash
tree envs
# envs/
# ├── dev/   main.tf  backend.tf  dev.tfvars
# └── prod/  main.tf  backend.tf  prod.tfvars
```

## Pièges courants

- Copier le code des modules dans chaque dossier : ils divergent.
- Utiliser le même backend et les mêmes droits pour tous les dossiers.

## À retenir

- Un dossier par environnement : état, backend et droits séparés.
- Les dossiers appellent les mêmes modules.
