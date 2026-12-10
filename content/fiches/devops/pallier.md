---
mot: PALLIER
titre: Pallier (atténuer)
niveau: 3
voir_aussi: [INCIDENT, DEGRADE, ROLLBACK]
docs:
  - titre: Google SRE Book – Managing Incidents
    url: https://sre.google/sre-book/managing-incidents/
defis:
  - affirmation: "Pendant une panne, on attend d'avoir la vraie correction."
    reponse: faux
    explication: "On pallie d'abord, on corrige ensuite."
    phrase: "On pallie d'abord, on corrige ensuite."
  - affirmation: "Couper une fonction peut suffire à rétablir le reste du service."
    reponse: vrai
    explication: "Le temps de comprendre."
    phrase: "Couper une fonction peut suffire à rétablir le reste du service."
---

## Définition

**Pallier** (mitigate), c'est **limiter les dégâts tout de suite**, avant la vraie correction : revenir à la version précédente, couper une fonction, rediriger le trafic, ajouter des machines.

## Analogie

Poser un seau sous une fuite avant d'appeler le plombier.

## En pratique

```bash
# couper la fonction fautive sans redéployer
kubectl -n boutique set env deploy/boutique RECOMMANDATIONS_ACTIVES=false
```

## Pièges courants

- Chercher la cause pendant que les clients subissent la panne.
- Oublier d'annuler la mesure provisoire une fois la vraie correction en place.

## À retenir

- On pallie d'abord, on corrige ensuite.
- Couper une fonction peut suffire à rétablir le reste du service.
