---
mot: COMPOSER
titre: Composer des modules
niveau: 2
voir_aussi: [MODULE, CHILD, ROOT]
docs:
  - titre: Documentation de Terraform – Composition de modules
    url: https://developer.hashicorp.com/terraform/language/modules/develop/composition
defis:
  - affirmation: "Un bon module crée toute l'infrastructure d'une entreprise."
    reponse: faux
    explication: "Il fait une chose."
    phrase: "Écrire un module géant qui fait tout : impossible à réutiliser ou à tester."
  - affirmation: "Les sorties d'un module servent d'entrées à un autre."
    reponse: vrai
    explication: "C'est ainsi qu'on les relie."
    phrase: "Les sorties de l'un deviennent les entrées de l'autre."
---

## Définition

**Composer**, c'est assembler de **petits modules** (réseau, base, appli) dans un module racine pour bâtir une infrastructure complète. On les relie en passant les **sorties** de l'un en **entrées** de l'autre.

## Analogie

Des briques de construction : chacune simple, l'ensemble ambitieux.

## En pratique

```hcl
module "reseau" {
  source = "./modules/reseau"
}

module "appli" {
  source    = "./modules/appli"
  subnet_id = module.reseau.subnet_id
}
```

## Pièges courants

- Écrire un module géant qui fait tout : impossible à réutiliser ou à tester.
- Faire lire à un module l'état d'un autre au lieu de passer des variables.

## À retenir

- On assemble de petits modules spécialisés.
- Les sorties de l'un deviennent les entrées de l'autre.
