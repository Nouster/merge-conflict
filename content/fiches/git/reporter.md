---
mot: "REPORTER"
titre: "Rôle Reporter"
niveau: 2
voir_aussi: [ROLE, REPORT]
docs:
  - titre: "Documentation GitLab – Rôle Reporter"
    url: https://docs.gitlab.com/user/permissions/
defis:
  - affirmation: "Un Reporter peut fusionner dans main."
    reponse: faux
    explication: "Il n'en a pas le droit."
    phrase: "Attendre qu'un Reporter pousse une branche."
  - affirmation: "Developer est le rôle au-dessus."
    reponse: vrai
    explication: "Il ne pousse pas de code."
    phrase: "Il ne pousse pas de code."
---

## Définition

**Reporter** est un rôle GitLab qui **lit le code** et gère les tickets, sans pousser.

## Analogie

L'observateur avec un carnet.

## En pratique

```bash
glab issue create --title "Bug"
```

## Pièges courants

- Attendre qu'un Reporter pousse une branche.
- Donner Developer à qui n'en a pas besoin.

## À retenir

- Il ne pousse pas de code.
- Il peut créer et trier des tickets.
