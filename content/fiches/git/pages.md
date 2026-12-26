---
mot: "PAGES"
titre: "GitHub Pages et GitLab Pages"
niveau: 1
voir_aussi: ["WIKI", "README"]
docs:
  - titre: "Documentation GitLab – GitHub Pages et GitLab Pages"
    url: https://docs.gitlab.com/user/project/pages/
defis:
  - affirmation: "GitHub Pages peut exécuter une base de données."
    reponse: faux
    explication: "Il ne sert que du statique."
    phrase: "Attendre un serveur qui exécute du code : Pages ne sert que des fichiers."
  - affirmation: "Il publie un site à partir d'un dépôt."
    reponse: vrai
    explication: "Pages sert des fichiers statiques."
    phrase: "Pages sert des fichiers statiques."
---

## Définition

**Pages** est le service qui **publie un site statique** à partir d'un dépôt.

## Analogie

Une vitrine installée directement devant l'atelier.

## En pratique

```bash
git push origin main
gh api repos/ada/site/pages
```

## Pièges courants

- Attendre un serveur qui exécute du code : Pages ne sert que des fichiers.
- Publier par erreur des fichiers privés dans le site.

## À retenir

- Pages sert des fichiers statiques.
- Le site se met à jour avec le dépôt.
