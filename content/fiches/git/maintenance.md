---
mot: MAINTENANCE
titre: git maintenance
niveau: 3
voir_aussi: [REPACK, SCALAR, PACKFILE, MONOREPO]
docs:
  - titre: Documentation Git – git maintenance
    url: https://git-scm.com/docs/git-maintenance
defis:
  - affirmation: "`git maintenance` ne fonctionne que quand on le lance à la main."
    reponse: faux
    explication: "`git maintenance start` le planifie en arrière-plan."
    phrase: "L'activer sur un dépôt de quelques mégaoctets : inutile."
  - affirmation: "`git maintenance start` ajoute des tâches régulières au planificateur du système."
    reponse: vrai
    explication: "Cron, launchd ou le planificateur de tâches selon la machine."
    phrase: "Utile pour les gros dépôts."
---

## Définition

**`git maintenance`** exécute des **tâches d'entretien** (regroupement de packfiles, `gc`, récupération anticipée) **en arrière-plan**, pour garder un gros dépôt rapide. `git maintenance start` les **planifie**.

## Analogie

Un entretien régulier de la voiture : on n'attend pas la panne.

## En pratique

```bash
git maintenance start                  # planifie l'entretien automatique
git maintenance run --task=gc          # lance une tâche à la main
git config --get-all maintenance.repo
```

## Pièges courants

- L'activer sur un dépôt de quelques mégaoctets : inutile.
- Croire que `gc` automatique suffit sur un énorme dépôt.

## À retenir

- Planifier l'entretien.
- Utile pour les gros dépôts.
