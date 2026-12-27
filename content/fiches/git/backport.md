---
mot: "BACKPORT"
titre: "Rétroportage"
niveau: 3
voir_aussi: [CHERRYPICK, RANGEDIFF]
docs:
  - titre: "Documentation Git – Rétroportage"
    url: https://git-scm.com/docs/git-cherry-pick
defis:
  - affirmation: "Un backport fusionne toute la branche principale."
    reponse: faux
    explication: "Il copie un commit précis."
    phrase: "Reporter une fonctionnalité entière sous couvert de correctif."
  - affirmation: "Des bots peuvent l'automatiser."
    reponse: vrai
    explication: "On reporte le correctif seul."
    phrase: "On reporte le correctif seul."
---

## Définition

Un **backport** **reporte un correctif** sur une version plus ancienne.

## Analogie

Poser la rustine aussi sur l'ancien modèle.

## En pratique

```bash
git switch release/1.x
git cherry-pick -x a1b2c3d
```

## Pièges courants

- Reporter une fonctionnalité entière sous couvert de correctif.
- Oublier de tester sur l'ancienne branche.

## À retenir

- On reporte le correctif seul.
- `-x` garde la trace.
