---
mot: "INVITER"
titre: "Inviter quelqu'un"
niveau: 1
voir_aussi: ["MEMBRE", "EQUIPE"]
docs:
  - titre: "Documentation GitLab – Inviter quelqu'un"
    url: https://docs.gitlab.com/user/project/members/
defis:
  - affirmation: "Une personne invitée a accès avant d'accepter."
    reponse: faux
    explication: "Elle doit d'abord accepter."
    phrase: "Donner des droits d'administration alors que l'écriture suffit."
  - affirmation: "Une invitation GitHub expire."
    reponse: vrai
    explication: "Une invitation doit être acceptée."
    phrase: "Une invitation doit être acceptée."
---

## Définition

**Inviter**, c'est **donner accès** à un projet à une personne, qui doit en général **accepter**.

## Analogie

Envoyer un carton d'invitation : on n'entre pas avant d'avoir répondu.

## En pratique

```bash
gh api -X PUT repos/ada/projet/collaborators/linus
gh repo view
```

## Pièges courants

- Donner des droits d'administration alors que l'écriture suffit.
- Oublier de retirer l'accès à la fin d'une mission.

## À retenir

- Une invitation doit être acceptée.
- On donne le rôle le plus limité qui suffit.
