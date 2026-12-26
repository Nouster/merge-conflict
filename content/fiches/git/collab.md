---
mot: "COLLAB"
titre: "Collaboration"
niveau: 1
voir_aussi: ["PULLREQUEST", "REVIEW"]
docs:
  - titre: "Documentation GitHub – Collaboration"
    url: https://docs.github.com/en/get-started/learning-about-github/github-glossary
defis:
  - affirmation: "Git interdit de travailler à plusieurs."
    reponse: faux
    explication: "Il est fait pour cela."
    phrase: "Travailler longtemps seul sur une grosse branche."
  - affirmation: "Chaque clone est une copie complète."
    reponse: vrai
    explication: "La collaboration passe par les branches et les PR."
    phrase: "La collaboration passe par les branches et les PR."
---

## Définition

**Collab** est la forme courte de **collaboration** : travailler à plusieurs sur le même code.

## Analogie

Une recette préparée à quatre mains.

## En pratique

```bash
git pull --rebase
gh pr create
```

## Pièges courants

- Travailler longtemps seul sur une grosse branche.
- Fusionner sans relecture.

## À retenir

- La collaboration passe par les branches et les PR.
- La relecture partage la connaissance.
