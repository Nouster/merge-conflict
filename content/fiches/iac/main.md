---
mot: MAIN
titre: "La branche main"
niveau: 1
voir_aussi: [GITOPS, VERSIONNER, RELECTURE]
docs:
  - titre: "Argo CD – Bonnes pratiques"
    url: https://argo-cd.readthedocs.io/en/stable/user-guide/best_practices/
defis:
  - affirmation: "GitOps impose que la production soit sur une branche nommée `main`."
    reponse: faux
    explication: "C'est une convention : l'outil suit la révision qu'on lui indique."
    phrase: "Croire le nom imposé : l'outil suit la branche qu'on lui désigne."
  - affirmation: "Protéger `main` oblige à relire avant de déployer."
    reponse: vrai
    explication: "Si elle est déployée automatiquement, la revue est le garde-fou."
    phrase: "On protège la branche déployée."
---

## Définition

**main** est la **branche principale** d'un dépôt. En GitOps, elle décrit souvent ce qui **tourne en production**.

## Analogie

Le menu affiché en salle : les essais restent en cuisine.

## En pratique

```yaml
source:
  repoURL: https://example.com/infra.git
  targetRevision: main # branche suivie
```

## Pièges courants

- Croire le nom imposé : l'outil suit la branche qu'on lui désigne.
- Pousser directement dessus sans revue.

## À retenir

- On protège la branche déployée.
- La protéger par des revues.
