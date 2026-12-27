---
mot: STATEFUL
titre: "Avec état"
niveau: 2
voir_aussi: [ADMIN, PREFIX, EPHEMERAL]
docs:
  - titre: "Kubernetes – Avec état"
    url: https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/
defis:
  - affirmation: "Un service avec état demande des sauvegardes."
    reponse: vrai
    explication: "Un service **stateful** garde des données entre les requêtes ou les redémarrages."
    phrase: "Garde un état."
  - affirmation: "Un service avec état se remplace comme un autre."
    reponse: faux
    explication: "Le mettre à l'échelle demande de répartir l'état."
    phrase: "On ne le remplace pas comme un autre : ses données comptent."
---

## Définition

Un service **stateful** garde des données entre les requêtes ou les redémarrages.

## Analogie

Un coffre qui se souvient.

## En pratique

```yaml
kind: StatefulSet   # identité et stockage stables
```

## Pièges courants

- On ne le remplace pas comme un autre : ses données comptent.
- Le mettre à l'échelle demande de répartir l'état.

## À retenir

- Garde un état.
- Sauvegarde obligatoire.
