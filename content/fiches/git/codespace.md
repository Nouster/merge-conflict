---
mot: "CODESPACE"
titre: "GitHub Codespaces"
niveau: 1
voir_aussi: ["CONTAINER", "EDITOR"]
docs:
  - titre: "Documentation GitHub – GitHub Codespaces"
    url: https://docs.github.com/en/codespaces/about-codespaces/what-are-codespaces
defis:
  - affirmation: "Un codespace exige d'installer Git chez soi."
    reponse: faux
    explication: "Tout est déjà dans l'environnement."
    phrase: "Oublier d'arrêter un codespace payant."
  - affirmation: "On peut l'ouvrir dans le navigateur."
    reponse: vrai
    explication: "Un codespace tourne chez GitHub."
    phrase: "Un codespace tourne chez GitHub."
---

## Définition

Un **codespace** est un **environnement de développement dans le cloud**, prêt en quelques minutes.

## Analogie

Un atelier loué, déjà équipé.

## En pratique

```bash
gh codespace create
gh codespace list
```

## Pièges courants

- Oublier d'arrêter un codespace payant.
- Y laisser du travail non poussé.

## À retenir

- Un codespace tourne chez GitHub.
- `devcontainer.json` le décrit.
