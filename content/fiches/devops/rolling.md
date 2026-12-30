---
mot: ROLLING
titre: Rolling update
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Rolling update
  url: https://kubernetes.io/docs/tutorials/kubernetes-basics/update/update-intro/
defis:
- affirmation: Une rolling update remplace les pods progressivement.
  reponse: vrai
  explication: Définir une readinessProbe.
  phrase: Définir une readinessProbe
- affirmation: Une rolling update arrête tous les pods avant de lancer les nouveaux.
  reponse: faux
  explication: Le trafic peut arriver sur des pods pas prêts.
  phrase: 'Déployer sans sonde de disponibilité : le trafic peut arriver sur des pods pas prêts.'
---

## Définition

Une rolling update **remplace les instances petit à petit**. Le service reste disponible pendant le déploiement.

## Analogie

Repeindre une salle de classe rangée par rangée sans renvoyer les élèves.

## En pratique

```yaml
strategy:
  type: RollingUpdate
  rollingUpdate:
    maxSurge: 1         # un pod en plus
    maxUnavailable: 0   # aucun en moins
```

## Pièges courants

- Déployer sans sonde de disponibilité : le trafic peut arriver sur des pods pas prêts.
- Oublier que deux versions cohabitent : l'API et la base doivent rester compatibles.

## À retenir

- Définir une readinessProbe
- Garder les deux versions compatibles
