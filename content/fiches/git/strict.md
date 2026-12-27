---
mot: "STRICT"
titre: "Branche à jour exigée"
niveau: 2
voir_aussi: [QUEUE, PROTECTED]
docs:
  - titre: "Documentation GitHub – Branche à jour exigée"
    url: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
defis:
  - affirmation: "En mode strict, une branche en retard peut fusionner."
    reponse: faux
    explication: "Elle doit d'abord être à jour."
    phrase: "Fusionner deux demandes vertes qui se cassent entre elles."
  - affirmation: "Une file de fusion évite les mises à jour à la main."
    reponse: vrai
    explication: "La branche doit inclure la base."
    phrase: "La branche doit inclure la base."
---

## Définition

Le mode **strict** exige que la branche soit **à jour avec la base** avant la fusion.

## Analogie

Revérifier son billet juste avant d'embarquer.

## En pratique

```bash
gh pr update-branch 12
```

## Pièges courants

- Fusionner deux demandes vertes qui se cassent entre elles.
- Activer ce mode sur un dépôt très actif sans file de fusion.

## À retenir

- La branche doit inclure la base.
- La CI est relancée après la mise à jour.
