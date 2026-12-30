---
mot: RECONCILE
titre: Réconciliation
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Réconciliation
  url: https://fluxcd.io/flux/concepts/
defis:
- affirmation: Une réconciliation ramène le cluster à ce que décrit Git.
  reponse: vrai
  explication: La boucle converge vers l'état décrit.
  phrase: La boucle converge vers l'état décrit
- affirmation: Une modification faite à la main dans le cluster est conservée par la réconciliation.
  reponse: faux
  explication: La boucle remet la version de Git.
  phrase: 'Corriger à la main dans le cluster : la boucle remet la version de Git.'
---

## Définition

Réconcilier, c'est **comparer l'état voulu à l'état réel et corriger l'écart**, en boucle. C'est le cœur des opérateurs et des outils GitOps.

## Analogie

Un thermostat qui mesure puis ajuste sans cesse.

## En pratique

```bash
# forcer une réconciliation avec Flux
flux reconcile source git flux-system
flux reconcile kustomization apps
# voir le résultat
flux get kustomizations
```

## Pièges courants

- Corriger à la main dans le cluster : la boucle remet la version de Git.
- Croire qu'elle n'a lieu qu'au commit : elle se répète à intervalle régulier.

## À retenir

- La boucle converge vers l'état décrit
- Git reste la source de vérité
