---
mot: "JSON"
titre: "Sortie JSON"
niveau: 2
voir_aussi: [GRAPHQL, REST]
docs:
  - titre: "Documentation GitHub – Sortie JSON"
    url: https://cli.github.com/manual/gh_help_formatting
defis:
  - affirmation: "La sortie `--json` est faite pour être lue par un humain."
    reponse: faux
    explication: "Elle est faite pour les programmes."
    phrase: "Découper la sortie texte avec des outils fragiles."
  - affirmation: "L'API de GitHub répond en JSON."
    reponse: vrai
    explication: "`--json` liste les champs voulus."
    phrase: "`--json` liste les champs voulus."
---

## Définition

**JSON** est le format de données renvoyé par l'API, et que `gh` peut afficher avec `--json`.

## Analogie

Un formulaire dont chaque case porte un nom.

## En pratique

```bash
gh pr list --json number,title
gh pr list --json title --jq ".[].title"
```

## Pièges courants

- Découper la sortie texte avec des outils fragiles.
- Demander tous les champs quand un seul suffit.

## À retenir

- `--json` liste les champs voulus.
- `--jq` filtre le résultat.
