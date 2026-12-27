---
mot: "SERIES"
titre: "Série de correctifs"
niveau: 3
voir_aussi: [RANGEDIFF, APPLY]
docs:
  - titre: "Documentation Git – Série de correctifs"
    url: https://git-scm.com/docs/git-format-patch
defis:
  - affirmation: "Les correctifs d'une série s'appliquent dans n'importe quel ordre."
    reponse: faux
    explication: "L'ordre est imposé."
    phrase: "Envoyer une série dont un correctif casse le build."
  - affirmation: "`--cover-letter` la présente."
    reponse: vrai
    explication: "L'ordre compte."
    phrase: "L'ordre compte."
---

## Définition

Une **série** est une **suite ordonnée de correctifs** formant un tout.

## Analogie

Les épisodes d'un feuilleton.

## En pratique

```bash
git format-patch -o series main..idee
git am series/*.patch
```

## Pièges courants

- Envoyer une série dont un correctif casse le build.
- Oublier la lettre d'accompagnement.

## À retenir

- L'ordre compte.
- Chaque correctif doit se tenir.
