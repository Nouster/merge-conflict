---
mot: "GUEST"
titre: "Rôle Guest"
niveau: 3
voir_aussi: [WRITE, ADMIN]
docs:
  - titre: "Documentation GitLab – Rôle Guest"
    url: https://docs.gitlab.com/user/permissions/
defis:
  - affirmation: "Un Guest peut pousser des branches."
    reponse: faux
    explication: "Il ne le peut pas."
    phrase: "Donner Guest à qui doit pousser."
  - affirmation: "Les droits montent avec le rôle."
    reponse: vrai
    explication: "Ses droits sont restreints."
    phrase: "Ses droits sont restreints."
---

## Définition

**Guest** est le rôle GitLab **le plus limité** : voir et ouvrir des tickets.

## Analogie

Le badge visiteur.

## En pratique

```bash
glab api projects/1/members
```

## Pièges courants

- Donner Guest à qui doit pousser.
- Croire qu'il voit le code de tout projet privé.

## À retenir

- Ses droits sont restreints.
- Il peut ouvrir un ticket.
