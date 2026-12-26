---
mot: "GITLAB"
titre: "GitLab"
niveau: 1
voir_aussi: ["GITHUB", "FORGE"]
docs:
  - titre: "Documentation GitLab – GitLab"
    url: https://docs.gitlab.com/user/project/merge_requests/
defis:
  - affirmation: "GitLab ne peut être utilisé qu'en ligne."
    reponse: faux
    explication: "On peut l'installer sur son serveur."
    phrase: "Chercher une « pull request » : GitLab dit merge request."
  - affirmation: "Merge request et pull request désignent la même idée."
    reponse: vrai
    explication: "GitLab propose des merge requests."
    phrase: "GitLab propose des merge requests."
---

## Définition

**GitLab** est une plateforme d'hébergement de dépôts Git, **installable sur son propre serveur**, où l'on propose ses changements par **merge request**.

## Analogie

Un atelier que l'on peut louer en ligne ou monter chez soi.

## En pratique

```bash
git remote add origin git@gitlab.com:ada/projet.git
glab mr create
```

## Pièges courants

- Chercher une « pull request » : GitLab dit merge request.
- Confondre GitLab et GitHub dans l'adresse du dépôt distant.

## À retenir

- GitLab propose des merge requests.
- Il peut être auto-hébergé.
