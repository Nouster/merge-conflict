---
mot: WINDOWS
titre: "Runner Windows"
niveau: 1
voir_aussi: [INDENT, PATHS, UBUNTU]
docs:
  - titre: "GitHub Docs – Runner Windows"
    url: https://docs.github.com/en/actions/concepts/runners/github-hosted-runners
defis:
  - affirmation: "Le shell par défaut d'un runner Windows est PowerShell."
    reponse: vrai
    explication: "**Windows** est proposé comme runner pour construire et tester des logiciels Windows."
    phrase: "Pour le code Windows."
  - affirmation: "Un script bash marche toujours tel quel sous Windows."
    reponse: faux
    explication: "Les fins de ligne CRLF peuvent casser des scripts."
    phrase: "Un script bash n'y marche pas forcément : le shell par défaut est PowerShell."
---

## Définition

**Windows** est proposé comme runner pour construire et tester des logiciels Windows.

## Analogie

Un atelier pour les pièces de cette marque.

## En pratique

```yaml
runs-on: windows-latest
```

## Pièges courants

- Un script bash n'y marche pas forcément : le shell par défaut est PowerShell.
- Les fins de ligne CRLF peuvent casser des scripts.

## À retenir

- Pour le code Windows.
- PowerShell par défaut.
