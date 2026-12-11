---
mot: CHAOS
titre: Chaos engineering
niveau: 3
voir_aussi: [RESILIENCE, POSTMORTEM, ALERTE]
docs:
  - titre: Principles of Chaos Engineering
    url: https://principlesofchaos.org/fr/
defis:
  - affirmation: "On lance le chaos engineering de préférence la nuit, sans surveillance."
    reponse: faux
    explication: "En heures ouvrées, équipe présente, avec de quoi arrêter."
    phrase: "En heures ouvrées, équipe présente."
  - affirmation: "Une expérience de chaos part d'une hypothèse et reste petite."
    reponse: vrai
    explication: "Avec de quoi arrêter."
    phrase: "Une hypothèse, une petite expérience, de quoi arrêter."
---

## Définition

Le **chaos engineering** provoque **volontairement des pannes** (couper un serveur, ralentir le réseau) pour vérifier que le système **résiste** comme prévu. On commence petit, en heures ouvrées, avec de quoi arrêter l'expérience.

## Analogie

L'exercice d'évacuation incendie : on déclenche l'alarme un jour calme pour découvrir les portes bloquées avant le vrai feu.

## En pratique

```bash
# Hypothèse : si un pod de l'API meurt, aucune requête n'échoue
kubectl delete pod -l app=api --wait=false
# observer les tableaux de bord pendant 5 minutes, puis noter le résultat
```

## Pièges courants

- Le lancer sans surveillance ni moyen d'arrêter : on crée un vrai incident.
- Commencer par la panne la plus grosse en pleine période de soldes.

## À retenir

- Provoquer des pannes pour vérifier la résilience.
- Une hypothèse, une petite expérience, de quoi arrêter.
- En heures ouvrées, équipe présente.
