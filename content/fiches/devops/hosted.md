---
mot: HOSTED
titre: "Runner hébergé"
niveau: 1
voir_aussi: [NEEDS, SYNTAX, ANCHOR]
docs:
  - titre: "GitHub Docs – Runner hébergé"
    url: https://docs.github.com/en/actions/concepts/runners/self-hosted-runners
defis:
  - affirmation: "Un runner hébergé par GitHub est neuf à chaque job."
    reponse: vrai
    explication: "Le premier est une machine neuve à chaque job."
    phrase: "GitHub-hosted : machine neuve."
  - affirmation: "Un runner auto-hébergé est effacé après chaque job."
    reponse: faux
    explication: "Sur un dépôt public, il peut exécuter le code d'un inconnu."
    phrase: "Un runner auto-hébergé n'est pas nettoyé tout seul entre deux jobs."
---

## Définition

Un runner est **hébergé** par GitHub, ou par vous (self-hosted). Le premier est une machine neuve à chaque job.

## Analogie

Une chambre d'hôtel ou sa propre maison.

## En pratique

```yaml
runs-on: [self-hosted, linux]   # votre machine
```

## Pièges courants

- Un runner auto-hébergé n'est pas nettoyé tout seul entre deux jobs.
- Sur un dépôt public, il peut exécuter le code d'un inconnu.

## À retenir

- GitHub-hosted : machine neuve.
- Self-hosted : à vous de l'entretenir.
