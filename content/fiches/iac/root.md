---
mot: ROOT
titre: Module racine
niveau: 2
voir_aussi: [CHILD, COMPOSER, BACKEND]
docs:
  - titre: Documentation de Terraform – Les modules
    url: https://developer.hashicorp.com/terraform/language/modules
defis:
  - affirmation: "Le module racine est un module spécial à télécharger."
    reponse: faux
    explication: "C'est le dossier où l'on lance Terraform."
    phrase: "Mettre un bloc backend dans un module enfant : il est ignoré."
  - affirmation: "Le backend se configure dans le module racine."
    reponse: vrai
    explication: "Pas dans un module enfant."
    phrase: "Elle porte le backend et appelle les enfants."
---

## Définition

Le module **racine** est le **dossier où l'on lance** `terraform apply`. Il configure le backend et les providers, et appelle les modules enfants. Chaque racine a son propre état.

## Analogie

Le chef de chantier : il coordonne les corps de métier.

## En pratique

```bash
cd envs/prod
terraform init
terraform apply
```

## Pièges courants

- Mettre un bloc backend dans un module enfant : il est ignoré.
- Tout mettre dans une seule racine : un apply touche toute l'entreprise.

## À retenir

- La racine est le dossier où l'on lance Terraform.
- Elle porte le backend et appelle les enfants.
