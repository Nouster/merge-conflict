---
mot: STATUS
titre: "Statut"
niveau: 1
voir_aussi: [SHELL, VERSION, BUILD]
docs:
  - titre: "GitHub Docs – Statut"
    url: https://docs.github.com/en/pull-requests
defis:
  - affirmation: "Un statut concerne un commit précis."
    reponse: vrai
    explication: "Il décide souvent de la suite."
    phrase: "État d'un run."
  - affirmation: "Le vert d'hier vaut pour le commit d'aujourd'hui."
    reponse: faux
    explication: "Ignorer les statuts rend la CI décorative."
    phrase: "Un statut vert d'hier ne vaut pas pour le commit d'aujourd'hui."
---

## Définition

Le **statut** dit où en est un run ou un commit. Il décide souvent de la suite.

## Analogie

Le suivi d'un colis.

## En pratique

```bash
gh run list --limit 3   # statut des derniers runs
```

## Pièges courants

- Un statut vert d'hier ne vaut pas pour le commit d'aujourd'hui.
- Ignorer les statuts rend la CI décorative.

## À retenir

- État d'un run.
- Il peut bloquer la fusion.
