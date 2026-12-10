---
mot: DRIFTCTL
titre: driftctl
niveau: 3
voir_aussi: [DERIVE, REFRESHONLY, IMPORT]
docs:
  - titre: Dépôt de driftctl (archivé)
    url: https://github.com/snyk/driftctl
defis:
  - affirmation: "driftctl corrigeait automatiquement la dérive."
    reponse: faux
    explication: "Il la signalait."
    phrase: "Croire qu'un `plan` sans changement prouve l'absence de dérive : il ne voit pas ce qui n'est pas dans le code."
  - affirmation: "driftctl listait les ressources cloud qu'aucun code ne gérait."
    reponse: vrai
    explication: "Les ressources orphelines."
    phrase: "Un plan vide ne voit pas ce qui est hors du code."
---

## Définition

**driftctl** était un outil libre de Snyk qui **détectait la dérive** et listait les ressources cloud **non gérées** par le code. Il a été arrêté en 2023, mais son idée reste : chercher régulièrement ce qui échappe à l'infrastructure as code.

## Analogie

Un inventaire surprise qui trouve des cartons sans étiquette dans l'entrepôt.

## En pratique

```bash
driftctl scan --from tfstate+s3://etat-exemple/prod/terraform.tfstate
```

## Pièges courants

- Croire qu'un `plan` sans changement prouve l'absence de dérive : il ne voit pas ce qui n'est pas dans le code.
- Détecter la dérive sans décider qui la corrige.

## À retenir

- driftctl détectait la dérive et les ressources non gérées.
- Un plan vide ne voit pas ce qui est hors du code.
