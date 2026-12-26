---
mot: "REOPEN"
titre: "Rouvrir un ticket"
niveau: 1
voir_aussi: ["CLOSED", "OPEN"]
docs:
  - titre: "Documentation GitHub – Rouvrir un ticket"
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues/administering-issues/closing-an-issue
defis:
  - affirmation: "Un ticket fermé est supprimé."
    reponse: faux
    explication: "Il peut être rouvert."
    phrase: "Ouvrir un doublon au lieu de rouvrir."
  - affirmation: "Une PR fusionnée ne se rouvre pas."
    reponse: vrai
    explication: "Un ticket fermé peut rouvrir."
    phrase: "Un ticket fermé peut rouvrir."
---

## Définition

**Reopen** **rouvre** un ticket ou une pull request fermé.

## Analogie

Ressortir un dossier de l'armoire.

## En pratique

```bash
gh issue reopen 12
gh pr reopen 8
```

## Pièges courants

- Ouvrir un doublon au lieu de rouvrir.
- Rouvrir sans expliquer pourquoi.

## À retenir

- Un ticket fermé peut rouvrir.
- L'historique des échanges est gardé.
