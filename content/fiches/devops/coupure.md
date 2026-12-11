---
mot: COUPURE
titre: Coupure de service
niveau: 1
voir_aussi: [DEPLOIEMENT, CRENEAU, ANNONCE]
docs:
  - titre: Martin Fowler – BlueGreenDeployment
    url: https://martinfowler.com/bliki/BlueGreenDeployment.html
defis:
  - affirmation: "Toute mise à jour impose une coupure de service."
    reponse: faux
    explication: "On peut remplacer les serveurs un par un."
    phrase: "Remplacer les serveurs un par un évite de tout couper."
  - affirmation: "Une coupure prévue s'annonce à l'avance."
    reponse: vrai
    explication: "Les utilisateurs s'organisent."
    phrase: "Une coupure prévue s'annonce à l'avance."
---

## Définition

Une **coupure** est une **interruption du service** : le site ne répond plus. Elle peut être prévue (maintenance) ou subie (panne). Les équipes cherchent à livrer sans en provoquer.

## Analogie

La coupure d'eau annoncée dans l'immeuble : on remplit des bouteilles avant.

## En pratique

```bash
# remplacer les serveurs un par un : jamais tout éteint
for s in web1 web2 web3; do ./deploy.sh "$s" 1.4.0; done
```

## Pièges courants

- Éteindre tous les serveurs en même temps pour aller plus vite.
- Oublier de prévenir les utilisateurs d'une coupure prévue.

## À retenir

- Une coupure prévue s'annonce à l'avance.
- Remplacer les serveurs un par un évite de tout couper.
