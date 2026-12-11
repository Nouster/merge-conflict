---
mot: TFSTATE
titre: Fichier terraform.tfstate
niveau: 2
voir_aussi: [STATE, BACKEND, SENSITIVE]
docs:
  - titre: Documentation de Terraform – L'état
    url: https://developer.hashicorp.com/terraform/language/state
defis:
  - affirmation: "On peut supprimer terraform.tfstate : Terraform le recalcule."
    reponse: faux
    explication: "Il recréerait tout en double."
    phrase: "Le committer dans Git : les secrets qu'il contient sont exposés."
  - affirmation: "Le fichier d'état peut contenir des mots de passe en clair."
    reponse: vrai
    explication: "Même marqués sensibles."
    phrase: "Il peut contenir des secrets en clair."
---

## Définition

**terraform.tfstate** est le fichier **JSON** où Terraform note chaque ressource qu'il gère et son identifiant réel chez le fournisseur. Sans lui, Terraform ne sait plus ce qu'il a créé. Il contient souvent des **secrets** : on le range dans un backend chiffré, jamais dans Git.

## Analogie

Le registre d'un notaire : sans lui, impossible de prouver ce qui t'appartient.

## En pratique

```bash
# Lire l'état sans ouvrir le JSON à la main
terraform state list
terraform state show aws_instance.web
```

## Pièges courants

- Le committer dans Git : les secrets qu'il contient sont exposés.
- Le modifier à la main : une virgule de travers et il ne se lit plus.

## À retenir

- L'état relie le code aux ressources réelles.
- Il peut contenir des secrets en clair.
