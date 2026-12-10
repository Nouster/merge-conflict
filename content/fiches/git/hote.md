---
mot: HOTE
titre: Hébergeur
niveau: 1
voir_aussi: [SERVEUR, DISTANT, TOKEN, README]
docs:
  - titre: GitHub – À propos de GitHub et de Git
    url: https://docs.github.com/fr/get-started/start-your-journey/about-github-and-git
defis:
  - affirmation: "GitHub et Git sont la même chose."
    reponse: faux
    explication: "Git est l'outil ; GitHub est un service qui l'héberge."
    phrase: "Dire « Git » pour parler de GitHub : ce sont deux choses différentes."
  - affirmation: "On peut changer d'hébergeur sans perdre l'historique."
    reponse: vrai
    explication: "Un dépôt contient tout l'historique : on le pousse ailleurs."
    phrase: "Changer d'hébergeur ne perd rien."
---

## Définition

Un **hébergeur** (GitHub, GitLab, Bitbucket) est un **service qui héberge des dépôts Git** et ajoute des outils : tickets, revues de code, intégration continue. Ce n'est pas Git lui-même.

## Analogie

Le syndic d'un immeuble : il gère le bâtiment, mais ne décide pas de ce que font les habitants.

## En pratique

```bash
git remote add origin https://gitlab.com/equipe/projet.git
git push -u origin main
```

## Pièges courants

- Dire « Git » pour parler de GitHub : ce sont deux choses différentes.
- Dépendre d'un seul hébergeur : l'historique doit rester copiable ailleurs.

## À retenir

- Git est l'outil, l'hébergeur le service.
- Changer d'hébergeur ne perd rien.
