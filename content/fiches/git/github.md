---
mot: "GITHUB"
titre: "GitHub"
niveau: 1
voir_aussi: ["GITLAB", "FORGE"]
docs:
  - titre: "Documentation GitHub – GitHub"
    url: https://docs.github.com/en/get-started/start-your-journey/about-github-and-git
defis:
  - affirmation: "Git a besoin de GitHub pour fonctionner."
    reponse: faux
    explication: "Git fonctionne sans hébergeur."
    phrase: "Croire que Git et GitHub sont la même chose."
  - affirmation: "GitHub appartient à Microsoft."
    reponse: vrai
    explication: "GitHub est un service, Git est l'outil."
    phrase: "GitHub est un service, Git est l'outil."
---

## Définition

**GitHub** est une **plateforme d'hébergement** de dépôts Git où l'on propose ses changements par **pull request**.

## Analogie

Une bibliothèque en ligne où chacun peut suggérer des corrections à un livre.

## En pratique

```bash
git remote add origin git@github.com:ada/projet.git
gh pr create
```

## Pièges courants

- Croire que Git et GitHub sont la même chose.
- Publier par erreur un secret dans un dépôt public.

## À retenir

- GitHub est un service, Git est l'outil.
- On y propose des changements par pull request.
