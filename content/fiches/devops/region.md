---
mot: REGION
titre: Région cloud
niveau: 3
voir_aussi: [ZONE, FAILOVER, SPOF]
docs:
  - titre: AWS – Regions and Availability Zones
    url: https://aws.amazon.com/about-aws/global-infrastructure/regions_az/
defis:
  - affirmation: "Une région est un seul centre de données."
    reponse: faux
    explication: "Elle regroupe plusieurs zones."
    phrase: "Une région regroupe plusieurs zones de disponibilité."
  - affirmation: "Déployer dans deux régions protège d'une catastrophe locale."
    reponse: vrai
    explication: "Au prix d'une latence entre elles."
    phrase: "Déployer dans deux régions protège d'une catastrophe locale."
---

## Définition

Une **région** est une **zone géographique** d'un fournisseur cloud (`eu-west-3` pour Paris chez AWS), qui regroupe **plusieurs zones de disponibilité**. On choisit la région proche de ses utilisateurs.

## Analogie

Une ville avec plusieurs casernes de pompiers.

## En pratique

```bash
aws ec2 describe-availability-zones --region eu-west-3 --query 'AvailabilityZones[].ZoneName'
```

## Pièges courants

- Tout mettre dans une région et croire qu'on est à l'abri de tout.
- Oublier où les données doivent rester pour la loi (RGPD).

## À retenir

- Une région regroupe plusieurs zones de disponibilité.
- Déployer dans deux régions protège d'une catastrophe locale.
