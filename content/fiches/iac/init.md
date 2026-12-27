---
mot: INIT
titre: "terraform init"
niveau: 1
voir_aussi: [TERRAFORM, SOURCE]
docs:
  - titre: "Documentation de Terraform – terraform init"
    url: https://developer.hashicorp.com/terraform/cli/commands/init
defis:
  - affirmation: "`terraform init` crée les ressources décrites dans les fichiers."
    reponse: faux
    explication: "Elle prépare seulement le dossier ; c'est `apply` qui crée les ressources."
    phrase: "Croire qu'`init` crée l'infrastructure : il prépare seulement le dossier de travail."
  - affirmation: "`terraform init` télécharge les providers nécessaires."
    reponse: vrai
    explication: "Il installe aussi les modules référencés."
    phrase: "`init` télécharge providers et modules."
---

## Définition

**`terraform init`** **prépare le dossier de travail** : il télécharge les providers et les modules, et configure le backend. Sans lui, `plan` ne peut pas tourner.

## Analogie

Sortir ses outils et les poser sur l'établi avant de commencer le chantier.

## En pratique

```bash
terraform init      # télécharge providers et modules
terraform plan
```

## Pièges courants

- Croire qu'`init` crée l'infrastructure : il prépare seulement le dossier de travail.
- Oublier de le relancer après avoir ajouté un module ou changé de backend.

## À retenir

- `init` télécharge providers et modules.
- C'est la première commande, sans risque à répéter.
