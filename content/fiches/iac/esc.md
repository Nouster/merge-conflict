---
mot: ESC
titre: "Pulumi ESC"
niveau: 3
voir_aussi: [PULUMI, SOPS, VAULT]
docs:
  - titre: "Pulumi – Documentation ESC"
    url: https://www.pulumi.com/docs/esc/
defis:
  - affirmation: "Pulumi ESC ne peut servir qu'à l'intérieur d'un programme Pulumi."
    reponse: faux
    explication: "`pulumi env run` fournit les valeurs à n'importe quelle commande."
    phrase: "Le croire réservé aux programmes Pulumi : d'autres outils peuvent l'utiliser."
  - affirmation: "Pulumi ESC centralise secrets et configuration dans des environnements."
    reponse: vrai
    explication: "Les projets importent ces environnements."
    phrase: "ESC : secrets et environnements au même endroit."
---

## Définition

**Pulumi ESC** (Environments, Secrets, and Configuration) regroupe secrets et réglages dans des **environnements** centralisés, pour éviter de les recopier de projet en projet.

## Analogie

Un coffre à clés commun à toute l'équipe, plutôt qu'un double dans chaque poche.

## En pratique

```bash
pulumi env init mon-org/web/dev
pulumi env run mon-org/web/dev -- printenv  # valeurs injectées
```

## Pièges courants

- Le croire réservé aux programmes Pulumi : d'autres outils peuvent l'utiliser.
- Recopier un secret dans chaque projet : la rotation devient pénible.

## À retenir

- ESC : secrets et environnements au même endroit.
- Un environnement peut en importer d'autres.
