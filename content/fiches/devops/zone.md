---
mot: ZONE
titre: Zone de disponibilité
niveau: 3
voir_aussi: [REGION, REPLIQUE, RESILIENCE]
docs:
  - titre: AWS – Regions and Availability Zones
    url: https://aws.amazon.com/about-aws/global-infrastructure/regions_az/
defis:
  - affirmation: "Deux zones d'une même région partagent le même courant."
    reponse: faux
    explication: "Chacune a son courant et son réseau."
    phrase: "Chaque zone a son courant et son réseau."
  - affirmation: "Répartir les répliques sur trois zones survit à la perte d'une zone."
    reponse: vrai
    explication: "Les deux autres servent."
    phrase: "Répartir les répliques sur trois zones survit à la perte d'une zone."
---

## Définition

Une **zone de disponibilité** est un ou plusieurs **centres de données indépendants** (courant, réseau, refroidissement) au sein d'une région. Les zones d'une région sont reliées par un réseau très rapide.

## Analogie

Trois hangars éloignés de quelques kilomètres : un incendie n'en touche qu'un.

## En pratique

```yaml
# répartir les pods d'un Deployment sur les zones
topologySpreadConstraints:
  - maxSkew: 1
    topologyKey: topology.kubernetes.io/zone
    whenUnsatisfiable: DoNotSchedule
    labelSelector:
      matchLabels:
        app: boutique
```

## Pièges courants

- Mettre toutes les répliques dans la même zone.
- Oublier que le trafic entre zones est souvent payant.

## À retenir

- Chaque zone a son courant et son réseau.
- Répartir les répliques sur trois zones survit à la perte d'une zone.
