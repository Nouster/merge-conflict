---
mot: AUDIT
titre: Audit
niveau: 3
voir_aussi: [SIGNATURE, PROTECTION, LOG, AUTEUR]
docs:
  - titre: Documentation Git – git log
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "Un historique réécrit est aussi fiable pour un audit qu'un historique intact."
    reponse: faux
    explication: "Une réécriture change les hash et peut cacher qui a fait quoi."
    phrase: "Faire confiance au nom d'auteur seul : sans signature, il se falsifie."
  - affirmation: "Un historique signé facilite l'audit."
    reponse: vrai
    explication: "On peut prouver qui a écrit quoi."
    phrase: "Signatures et branches protégées renforcent la preuve."
---

## Définition

Un **audit** examine **ce qui a été fait, par qui et quand**. L'historique Git en est la matière : **auteurs**, **dates**, **messages**, **signatures**. La **protection de branche** évite qu'il soit réécrit.

## Analogie

Les registres d'une comptabilité : toute modification laisse une trace.

## En pratique

```bash
git log --since="2026-01-01" --format="%h %an %ad %s" --date=short
git shortlog -sne                      # qui a écrit combien de commits
git log --show-signature -5            # les cinq derniers commits, avec vérification
```

## Pièges courants

- Faire confiance au nom d'auteur seul : sans signature, il se falsifie.
- Autoriser les push forcés : l'historique peut être modifié sans trace.

## À retenir

- Qui, quoi, quand : l'historique en témoigne.
- Signatures et branches protégées renforcent la preuve.
