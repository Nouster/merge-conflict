---
mot: BADGE
titre: Badge de CI
niveau: 1
voir_aussi: [WORKFLOW, PIPELINE, BUILD]
docs:
  - titre: Documentation GitHub Actions – Ajouter un badge
    url: https://docs.github.com/fr/actions/monitoring-and-troubleshooting-workflows/monitoring-workflows/adding-a-workflow-status-badge
defis:
  - affirmation: "Un badge de CI reste correct même si le workflow est renommé."
    reponse: faux
    explication: "L'image ne s'affiche plus."
    phrase: "Pointer vers un workflow renommé : l'image ne s'affiche plus."
  - affirmation: "Un badge de CI se met à jour tout seul."
    reponse: vrai
    explication: "Vert ou rouge selon le dernier run."
    phrase: "Vert ou rouge, mis à jour tout seul."
---

## Définition

Un **badge** est une petite image, souvent en haut du README, qui affiche **l'état de la CI** : vert si la dernière exécution passe, rouge sinon. Il se met à jour tout seul.

## Analogie

Le voyant vert ou rouge au-dessus d'une caisse : on voit d'un coup d'œil si elle est ouverte.

## En pratique

```bash
# Dans le README.md :
echo '![CI](https://github.com/acme/boutique/actions/workflows/ci.yml/badge.svg)' >> README.md
```

## Pièges courants

- Un badge rouge depuis des semaines que plus personne ne regarde.
- Pointer vers un workflow renommé : l'image ne s'affiche plus.

## À retenir

- L'état de la CI en image.
- Vert ou rouge, mis à jour tout seul.
