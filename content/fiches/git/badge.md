---
mot: "BADGE"
titre: "Badge"
niveau: 2
voir_aussi: [COVERAGE, CHECKS]
docs:
  - titre: "Documentation GitHub – Badge"
    url: https://docs.github.com/en/actions/how-tos/monitor-workflows/add-a-workflow-status-badge
defis:
  - affirmation: "Un badge lance la CI quand on l'affiche."
    reponse: faux
    explication: "Il ne fait que montrer l'état."
    phrase: "Accumuler des badges décoratifs."
  - affirmation: "Il peut montrer la couverture."
    reponse: vrai
    explication: "Il reflète un état."
    phrase: "Il reflète un état."
---

## Définition

Un **badge** est une **petite image d'état** affichée dans un README.

## Analogie

Le voyant vert en façade.

## En pratique

```bash
echo "![CI](https://github.com/ada/projet/actions/workflows/ci.yml/badge.svg)" >> README.md
```

## Pièges courants

- Accumuler des badges décoratifs.
- Laisser un badge pointer vers un ancien workflow.

## À retenir

- Il reflète un état.
- Il s'insère comme une image.
