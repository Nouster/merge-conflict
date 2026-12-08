---
mot: STATE
titre: State
niveau: 2
voir_aussi: [TERRAFORM, PLAN, BACKEND]
docs:
  - titre: Terraform – L'état (state)
    url: https://developer.hashicorp.com/terraform/language/state
defis:
  - affirmation: "Le fichier d'état se commite dans Git avec le code."
    reponse: faux
    explication: "Il peut contenir des mots de passe en clair : on ne le commite jamais."
    phrase: "Commiter le fichier d'état dans Git : il peut contenir des mots de passe en clair."
  - affirmation: "L'état fait le lien entre le code et les ressources réelles."
    reponse: vrai
    explication: "Sans lui, Terraform ne sait plus ce qu'il gère."
    phrase: "Fait le lien entre le code et les ressources réelles."
---

## Définition

Le **state** (état) est le fichier où Terraform note **quelles ressources il a créées** et leurs attributs. À chaque `plan`, il compare le code, l'état et la réalité pour savoir quoi changer.

## Analogie

Le carnet de commandes d'un entrepôt : sans lui, impossible de savoir ce qui a déjà été livré.

## En pratique

```bash
terraform state list
terraform state show aws_instance.web
```

## Pièges courants

- Commiter le fichier d'état dans Git : il peut contenir des mots de passe en clair.
- Le modifier à la main : une erreur et Terraform perd le lien avec la réalité.

## À retenir

- Fait le lien entre le code et les ressources réelles.
- Contient des secrets : jamais dans Git.
- Se partage via un backend distant.
