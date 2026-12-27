---
mot: README
titre: README
niveau: 2
voir_aussi: [CHILD]
docs:
  - titre: Documentation de Terraform – Structure d'un module
    url: https://developer.hashicorp.com/terraform/language/modules/develop/structure
defis:
  - affirmation: "Terraform lit le README pour configurer le module."
    reponse: faux
    explication: "Le README s'adresse aux humains ; seuls les fichiers de configuration comptent."
    phrase: "Croire qu'il configure quelque chose : il sert à expliquer."
  - affirmation: "La racine d'un module Terraform devrait contenir un README."
    reponse: vrai
    explication: "La structure standard le recommande."
    phrase: "Un module se présente avec un README."
---

## Définition

Le **README** est le fichier qui **présente un module** : à quoi il sert et comment l'appeler. Il évite de lire tout le code avant de s'en servir.

## Analogie

La notice glissée dans la boîte d'un meuble à monter.

## En pratique

```bash
modules/reseau/
  README.md      # à lire en premier
  main.tf
  variables.tf
  outputs.tf
```

## Pièges courants

- Croire qu'il configure quelque chose : il sert à expliquer.
- Y copier un secret dans un exemple d'appel.

## À retenir

- Un module se présente avec un README.
- Il montre un exemple d'appel.
