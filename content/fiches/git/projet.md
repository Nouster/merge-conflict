---
mot: "PROJET"
titre: "Projet GitLab"
niveau: 1
voir_aussi: ["GROUPE", "DEPOT"]
docs:
  - titre: "Documentation GitLab – Projet GitLab"
    url: https://docs.gitlab.com/user/project/
defis:
  - affirmation: "Un projet GitLab ne contient que du code."
    reponse: faux
    explication: "Il a aussi tickets et wiki."
    phrase: "Confondre projet et groupe."
  - affirmation: "Un groupe peut réunir plusieurs projets."
    reponse: vrai
    explication: "Un projet contient un dépôt."
    phrase: "Un projet contient un dépôt."
---

## Définition

Un **projet** GitLab est un espace qui contient **un dépôt, ses tickets, son wiki et ses réglages**.

## Analogie

Un atelier avec l'établi, le cahier des tâches et le mode d'emploi.

## En pratique

```bash
glab repo create demo
git clone https://gitlab.com/groupe/demo.git
```

## Pièges courants

- Confondre projet et groupe.
- Mettre plusieurs applications sans lien dans un projet.

## À retenir

- Un projet contient un dépôt.
- Il peut appartenir à un groupe.
