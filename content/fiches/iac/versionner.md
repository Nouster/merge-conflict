---
mot: VERSIONNER
titre: Versionner son infrastructure
niveau: 1
voir_aussi: [TRACABLE, RELECTURE, TERRAFORM]
docs:
  - titre: Documentation de Terraform – Bonnes pratiques de gestion de version
    url: https://developer.hashicorp.com/terraform/tutorials/cloud/versioning
defis:
  - affirmation: "On versionne aussi le fichier d'état dans Git."
    reponse: faux
    explication: "Il contient des secrets et change sans cesse."
    phrase: "Committer le fichier d'état : il contient parfois des mots de passe en clair."
  - affirmation: "Versionner permet de revenir à une version précédente de l'infrastructure."
    reponse: vrai
    explication: "Avec `git revert`."
    phrase: "Versionner permet de revenir à une version précédente."
---

## Définition

**Versionner**, c'est mettre les fichiers `.tf` ou les playbooks dans **Git**. On garde l'historique de chaque changement, on peut relire avant d'appliquer et revenir en arrière.

## Analogie

Les versions successives d'un plan d'architecte, toutes archivées et datées.

## En pratique

```bash
# Ne pas versionner l'état ni les dossiers de travail
printf '%s\n' '.terraform/' '*.tfstate' '*.tfstate.backup' >> .gitignore
git add main.tf .gitignore
git commit -m "Ajouter le bucket de logs"
```

## Pièges courants

- Committer le fichier d'état : il contient parfois des mots de passe en clair.
- Modifier l'infrastructure à la main sans passer par le dépôt : l'historique ment.

## À retenir

- Le code d'infrastructure vit dans Git, comme le reste.
- Versionner permet de revenir à une version précédente.
