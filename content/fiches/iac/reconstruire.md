---
mot: RECONSTRUIRE
titre: Reconstruire depuis le code
niveau: 1
voir_aussi: [DUPLIQUER, SNOWFLAKE, BETAIL]
docs:
  - titre: Documentation de Terraform – Qu'est-ce que l'infrastructure as code
    url: https://developer.hashicorp.com/terraform/intro
defis:
  - affirmation: "Après une panne totale, on reconstruit en suivant la mémoire de l'équipe."
    reponse: faux
    explication: "On rejoue le code."
    phrase: "Faire « juste un petit réglage » à la main : il disparaîtra à la reconstruction."
  - affirmation: "Reconstruire régulièrement un environnement prouve que le code est complet."
    reponse: vrai
    explication: "Sinon, on le découvre le jour de la panne."
    phrase: "Reconstruire régulièrement prouve que le code est complet."
---

## Définition

Avec l'infrastructure as code, on peut **reconstruire** tout un environnement **depuis le code**, à l'identique. C'est la meilleure assurance contre une panne totale, à condition que **rien** n'ait été fait à la main.

## Analogie

Un plan de maison détaillé : si elle brûle, on rebâtit la même.

## En pratique

```bash
# Remonter un environnement complet à partir du dépôt
git clone https://exemple.fr/infra.git && cd infra
terraform init && terraform apply -var-file=prod.tfvars
```

## Pièges courants

- Faire « juste un petit réglage » à la main : il disparaîtra à la reconstruction.
- Ne jamais tester la reconstruction et découvrir le jour J qu'il manque des morceaux.

## À retenir

- Le code permet de tout remonter à l'identique.
- Reconstruire régulièrement prouve que le code est complet.
