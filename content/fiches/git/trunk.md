---
mot: TRUNK
titre: Trunk-based development
niveau: 2
voir_aussi: [GITFLOW, BRANCHE, MERGE]
docs:
  - titre: Trunk Based Development
    url: https://trunkbaseddevelopment.com/
defis:
  - affirmation: "En trunk-based, une fonction pas finie est cachée par un feature flag."
    reponse: vrai
    explication: "Elle peut ainsi être fusionnée tôt."
    phrase: "Branches courtes, feature flags."
  - affirmation: "Des branches d'une semaine sont compatibles avec le trunk-based."
    reponse: faux
    explication: "Les conflits reviennent ; on intègre chaque jour."
    phrase: "Garder des branches d'une semaine en disant faire du trunk-based : les conflits reviennent."
---

## Définition

En **trunk-based development**, tout le monde intègre de petits changements dans **une seule branche** (le tronc, souvent `main`) au moins une fois par jour. Les branches vivent quelques heures ; le code pas fini est caché derrière un **feature flag**.

## Analogie

Une cuisine où chacun dépose ses légumes coupés dans la même marmite au fil de l'eau, plutôt que de préparer son plat seul pendant une semaine.

## En pratique

```bash
git switch -c fix/tva main      # branche de quelques heures
git commit -am "fix: arrondi de la TVA"
git push -u origin fix/tva      # revue rapide, puis merge dans main le jour même
```

## Pièges courants

- Garder des branches d'une semaine en disant faire du trunk-based : les conflits reviennent.
- Fusionner une fonction pas finie sans feature flag : les utilisateurs la voient.

## À retenir

- Une branche principale, intégrée chaque jour.
- Branches courtes, feature flags.
- Le contraire des branches longues de Git flow.
