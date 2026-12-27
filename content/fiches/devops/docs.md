---
mot: DOCS
titre: "Documentation"
niveau: 1
voir_aussi: [TRUST, CULTURE, OPS]
docs:
  - titre: "GitHub Docs – Documentation"
    url: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
defis:
  - affirmation: "Une documentation dans le dépôt se relit avec le code."
    reponse: vrai
    explication: "Gardées dans le dépôt, elles suivent le code."
    phrase: "À jour avec le code."
  - affirmation: "Une documentation écrite une fois reste juste."
    reponse: faux
    explication: "Tout documenter noie l'essentiel."
    phrase: "Une documentation écrite une seule fois devient vite fausse."
---

## Définition

Les **docs** expliquent comment utiliser et faire évoluer un projet. Gardées dans le dépôt, elles suivent le code.

## Analogie

La notice rangée dans la boîte.

## En pratique

```bash
ls docs/
git log -1 -- docs/installation.md
```

## Pièges courants

- Une documentation écrite une seule fois devient vite fausse.
- Tout documenter noie l'essentiel.

## À retenir

- À jour avec le code.
- Relue en pull request.
