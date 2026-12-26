---
mot: MACOS
titre: "Runner macOS"
niveau: 1
voir_aussi: [DOWNLOAD, "NULL", TOKEN]
docs:
  - titre: "GitHub Docs – Runner macOS"
    url: https://docs.github.com/en/actions/concepts/runners/github-hosted-runners
defis:
  - affirmation: "Construire une application iOS demande un runner macOS."
    reponse: vrai
    explication: "Les runners `macos` servent surtout aux applications Apple."
    phrase: "Indispensable pour iOS."
  - affirmation: "Un site web doit être construit sur un runner macOS."
    reponse: faux
    explication: "`latest` change de version avec le temps."
    phrase: "Un runner macOS n'est pas nécessaire pour du code web : Linux coûte moins cher."
---

## Définition

**macOS** est le système des Mac. Les runners `macos` servent surtout aux applications Apple.

## Analogie

Un atelier spécialisé, plus cher à louer.

## En pratique

```yaml
runs-on: macos-latest
```

## Pièges courants

- Un runner macOS n'est pas nécessaire pour du code web : Linux coûte moins cher.
- `latest` change de version avec le temps.

## À retenir

- Indispensable pour iOS.
- Plus coûteux.
