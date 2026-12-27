---
mot: REGION
titre: Région
niveau: 2
voir_aussi: [PROD, AURORA]
docs:
  - titre: Documentation d'AWS – Régions et zones
    url: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html
defis:
  - affirmation: "Une région et une zone de disponibilité désignent la même chose."
    reponse: faux
    explication: "Une région regroupe plusieurs zones de disponibilité."
    phrase: "Les confondre : la région contient les zones."
  - affirmation: "Le choix de la région détermine où les ressources sont créées."
    reponse: vrai
    explication: "Il pèse sur la latence et la localisation des données."
    phrase: "La région dit où vivent les ressources."
---

## Définition

Une **région** est une **zone géographique** d'un fournisseur cloud où l'on crée ses ressources. Elle regroupe **plusieurs zones de disponibilité** isolées.

## Analogie

La ville où l'on ouvre un magasin ; les zones seraient ses quartiers.

## En pratique

```hcl
provider "aws" {
  region = "eu-west-3"   # Paris
}
```

## Pièges courants

- Les confondre : la région contient les zones.
- Réutiliser un identifiant d'AMI d'une région à l'autre.

## À retenir

- La région dit où vivent les ressources.
- Elle se règle sur le provider.
