---
mot: "ROLE"
titre: "Rôle"
niveau: 2
voir_aussi: [READ, TEAM]
docs:
  - titre: "Documentation GitLab – Rôle"
    url: https://docs.gitlab.com/user/permissions/
defis:
  - affirmation: "Tous les membres ont les mêmes droits."
    reponse: faux
    explication: "Leur rôle les distingue."
    phrase: "Donner le rôle le plus haut par facilité."
  - affirmation: "GitLab et GitHub ont des rôles différents."
    reponse: vrai
    explication: "Le rôle fixe les droits."
    phrase: "Le rôle fixe les droits."
---

## Définition

Un **rôle** regroupe des **permissions** attribuées à un membre.

## Analogie

La fonction inscrite sur le badge.

## En pratique

```bash
gh api repos/ada/projet/collaborators
```

## Pièges courants

- Donner le rôle le plus haut par facilité.
- Oublier de retirer un rôle au départ.

## À retenir

- Le rôle fixe les droits.
- On donne le minimum utile.
