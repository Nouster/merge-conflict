---
mot: "MEMBRE"
titre: "Membre"
niveau: 1
voir_aussi: ["EQUIPE", "INVITER", "GROUPE"]
docs:
  - titre: "Documentation GitLab – Membre"
    url: https://docs.gitlab.com/user/project/members/
defis:
  - affirmation: "Toute personne qui ouvre un ticket devient membre."
    reponse: faux
    explication: "Il faut être ajouté."
    phrase: "Donner le rôle le plus élevé à tout le monde."
  - affirmation: "Les rôles GitLab vont de Guest à Owner."
    reponse: vrai
    explication: "Le rôle décide des droits."
    phrase: "Le rôle décide des droits."
---

## Définition

Un **membre** est une personne **ajoutée à un projet, un groupe ou une organisation**, avec un **rôle** qui fixe ses droits.

## Analogie

Une personne inscrite à un club, avec ou sans les clés du local.

## En pratique

```bash
gh api orgs/acme/members
gh api repos/ada/projet/collaborators
```

## Pièges courants

- Donner le rôle le plus élevé à tout le monde.
- Confondre membre d'organisation et contributeur ponctuel.

## À retenir

- Le rôle décide des droits.
- Un membre est ajouté explicitement.
