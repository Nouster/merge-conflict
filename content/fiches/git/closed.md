---
mot: "CLOSED"
titre: "État fermé"
niveau: 1
voir_aussi: ["OPEN", "ISSUE"]
docs:
  - titre: "Documentation GitLab – État fermé"
    url: https://docs.gitlab.com/user/project/issues/managing_issues/
defis:
  - affirmation: "Fermer un ticket l'efface définitivement."
    reponse: faux
    explication: "Il reste consultable et peut être rouvert."
    phrase: "Croire qu'un ticket fermé est supprimé."
  - affirmation: "`Closes #12` ferme le ticket à la fusion."
    reponse: vrai
    explication: "Un ticket fermé reste consultable."
    phrase: "Un ticket fermé reste consultable."
---

## Définition

**Closed** est l'état d'un ticket **terminé ou abandonné**, ou d'une demande **refermée sans fusion**.

## Analogie

Un dossier rangé dans l'armoire : on peut le ressortir.

## En pratique

```bash
gh issue list --state closed
gh issue close 12
gh issue reopen 12
```

## Pièges courants

- Croire qu'un ticket fermé est supprimé.
- Fermer un ticket sans expliquer pourquoi.

## À retenir

- Un ticket fermé reste consultable.
- On peut le rouvrir à tout moment.
