---
mot: "TYPES"
titre: "Clé types"
niveau: 3
voir_aussi: [ECOSYSTEM, INPUTS]
docs:
  - titre: "Documentation GitHub – Clé types"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
defis:
  - affirmation: "`types` choisit le langage du projet."
    reponse: faux
    explication: "Elle filtre les actions."
    phrase: "Oublier `synchronize` et rater les nouveaux commits."
  - affirmation: "Les valeurs par défaut varient."
    reponse: vrai
    explication: "Elle précise l'événement."
    phrase: "Elle précise l'événement."
---

## Définition

La clé **`types`** filtre les **actions d'un événement** déclencheur.

## Analogie

Ne sonner que pour certaines visites.

## En pratique

```bash
cat .github/workflows/ci.yml
```

## Pièges courants

- Oublier `synchronize` et rater les nouveaux commits.
- Déclencher sur toutes les actions.

## À retenir

- Elle précise l'événement.
- Chaque événement a ses valeurs.
