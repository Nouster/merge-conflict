---
mot: HOOK
titre: "Hook (point d'accroche)"
niveau: 3
voir_aussi: [BEFOREALL, AFTEREACH, LIFECYCLE, SETUP]
docs:
  - titre: "Git – githooks"
    url: https://git-scm.com/docs/githooks
defis:
  - affirmation: "La CI reste nécessaire même avec un hook."
    reponse: vrai
    explication: "Le hook local se contourne."
    phrase: "La CI reste le vrai garde-fou."
  - affirmation: "Un hook local ne peut pas être contourné."
    reponse: faux
    explication: "`--no-verify` le saute."
    phrase: "Compter sur un hook local comme seule protection : `--no-verify` le contourne."
---

## Définition

Un hook est **un code appelé automatiquement à un moment précis** : avant un commit, autour d'un test, ou au rendu d'un composant React.

## Analogie

Le minuteur du four : on le règle une fois, il agit au bon moment.

## En pratique

```bash
#!/bin/sh
# .git/hooks/pre-commit (fichier exécutable)
# un code de sortie non nul annule le commit
npm test
```

## Pièges courants

- Compter sur un hook local comme seule protection : `--no-verify` le contourne.
- Oublier de rendre le script exécutable.

## À retenir

- Un hook agit sans appel manuel.
- La CI reste le vrai garde-fou.
