---
mot: "CHERRYMARK"
titre: "--cherry-mark"
niveau: 3
voir_aussi: [BACKPORT, RANGEDIFF]
docs:
  - titre: "Documentation Git – --cherry-mark"
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "Deux commits équivalents ont le même identifiant."
    reponse: faux
    explication: "Leurs identifiants diffèrent."
    phrase: "L'employer avec deux points au lieu de trois."
  - affirmation: "`--cherry-pick` les masque."
    reponse: vrai
    explication: "`=` signale un équivalent."
    phrase: "`=` signale un équivalent."
---

## Définition

**`--cherry-mark`** repère les commits **au même changement** des deux côtés.

## Analogie

Entourer les doublons de deux listes.

## En pratique

```bash
git log --cherry-mark --left-right main...idee
```

## Pièges courants

- L'employer avec deux points au lieu de trois.
- Se fier au seul SHA pour trouver un report.

## À retenir

- `=` signale un équivalent.
- La comparaison porte sur le changement.
