---
mot: LOCALS
titre: Bloc locals
niveau: 2
voir_aussi: [INPUT, OUTPUT, HCL]
docs:
  - titre: Documentation de Terraform – Les valeurs locales
    url: https://developer.hashicorp.com/terraform/language/values/locals
defis:
  - affirmation: "Une valeur locale peut être changée avec `-var`."
    reponse: faux
    explication: "Seules les variables le peuvent."
    phrase: "En faire des variables cachées que l'on modifie à la main pour chaque environnement."
  - affirmation: "`local.nom` réutilise une valeur calculée une seule fois."
    reponse: vrai
    explication: "Pour ne pas répéter une expression."
    phrase: "On ne peut pas la changer de l'extérieur."
---

## Définition

Le bloc **locals** définit des **valeurs calculées** une fois et réutilisées dans le module : un préfixe de nom, une table de tags. Contrairement aux variables, on ne peut pas les changer de l'extérieur.

## Analogie

Une formule écrite une fois en haut d'un tableur, réutilisée partout.

## En pratique

```hcl
locals {
  prefixe = "${var.projet}-${var.env}"
  tags = {
    projet = var.projet
    env    = var.env
  }
}
```

## Pièges courants

- En faire des variables cachées que l'on modifie à la main pour chaque environnement.
- Empiler des locals qui dépendent les uns des autres sur dix niveaux.

## À retenir

- locals calcule une valeur une fois pour tout le module.
- On ne peut pas la changer de l'extérieur.
