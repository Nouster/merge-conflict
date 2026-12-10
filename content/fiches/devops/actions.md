---
mot: ACTIONS
titre: GitHub Actions
niveau: 1
voir_aussi: [WORKFLOW, USES, INTEGRATION]
docs:
  - titre: GitHub Docs – Understanding GitHub Actions
    url: https://docs.github.com/en/actions/about-github-actions/understanding-github-actions
defis:
  - affirmation: "GitHub Actions ne sert qu'à lancer des tests."
    reponse: faux
    explication: "Il automatise aussi les releases, les étiquettes, les déploiements…"
    phrase: "Il automatise bien plus que les tests : releases, déploiements, tri des issues."
  - affirmation: "Les workflows se rangent dans le dossier `.github/workflows/`."
    reponse: vrai
    explication: "Chaque fichier YAML en est un."
    phrase: "Les workflows se rangent dans le dossier `.github/workflows/`."
---

## Définition

**GitHub Actions** est le service d'**automatisation** intégré à GitHub : à chaque événement du dépôt, il lance des workflows écrits en YAML sur des machines fournies par GitHub.

## Analogie

Un robot de cuisine branché au frigo : dès qu'on y range quelque chose, il se met en route.

## En pratique

```bash
mkdir -p .github/workflows
ls .github/workflows        # ci.yml, release.yml…
```

## Pièges courants

- Mettre un fichier en dehors de `.github/workflows/` : il est ignoré.
- Laisser des secrets en clair dans un fichier de workflow.

## À retenir

- Les workflows se rangent dans le dossier `.github/workflows/`.
- Il automatise bien plus que les tests : releases, déploiements, tri des issues.
