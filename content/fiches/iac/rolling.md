---
mot: ROLLING
titre: Mise à jour progressive
niveau: 3
voir_aussi: [SERIAL, REMPLACER, BAKE]
docs:
  - titre: Documentation d'AWS – Instance refresh
    url: https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh.html
defis:
  - affirmation: "Une mise à jour progressive coupe le service pendant le remplacement."
    reponse: faux
    explication: "Les autres machines servent."
    phrase: "Remplacer trop de machines par vague : la capacité restante ne tient pas la charge."
  - affirmation: "Un contrôle de santé arrête la vague si les nouvelles machines échouent."
    reponse: vrai
    explication: "Pour limiter les dégâts."
    phrase: "Le contrôle de santé arrête une vague qui échoue."
---

## Définition

Une mise à jour **progressive** (rolling update) remplace les machines **par vagues** : quelques-unes à la fois, pendant que les autres continuent de servir. Si les nouvelles échouent au **contrôle de santé**, la vague s'arrête.

## Analogie

Changer les pneus d'une voiture un par un, sans jamais la poser au sol.

## En pratique

```bash
aws autoscaling start-instance-refresh \
  --auto-scaling-group-name web \
  --preferences '{"MinHealthyPercentage": 90}'
```

## Pièges courants

- Remplacer trop de machines par vague : la capacité restante ne tient pas la charge.
- Ne pas avoir de contrôle de santé : une image cassée remplace tout le parc.

## À retenir

- On remplace par vagues, sans coupure.
- Le contrôle de santé arrête une vague qui échoue.
