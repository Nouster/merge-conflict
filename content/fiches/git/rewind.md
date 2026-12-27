---
mot: "REWIND"
titre: "Rembobinage"
niveau: 3
voir_aussi: [REBASE, PICK]
docs:
  - titre: "Documentation Git – Rembobinage"
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "Le rembobinage supprime les commits pour de bon."
    reponse: faux
    explication: "Ils sont rejoués."
    phrase: "Interrompre sans `--abort`."
  - affirmation: "`ORIG_HEAD` garde l'ancienne pointe."
    reponse: vrai
    explication: "La branche repart de la base."
    phrase: "La branche repart de la base."
---

## Définition

Le **rewind** est l'étape où le rebase **revient à la base** avant de rejouer.

## Analogie

Rembobiner la cassette avant de réenregistrer.

## En pratique

```bash
git rebase main
```

## Pièges courants

- Interrompre sans `--abort`.
- Croire les commits perdus pendant le rejeu.

## À retenir

- La branche repart de la base.
- Les commits sont rejoués ensuite.
