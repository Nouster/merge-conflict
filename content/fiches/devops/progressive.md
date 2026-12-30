---
mot: PROGRESSIVE
titre: "Livraison progressive"
niveau: 2
voir_aussi: [AUDIT, SCAN, ATTEST]
docs:
  - titre: "argoproj.github.io – Livraison progressive"
    url: https://argoproj.github.io/argo-rollouts/
defis:
  - affirmation: "On élargit seulement si les mesures restent bonnes."
    reponse: vrai
    explication: "La **livraison progressive** expose une nouveauté à une petite part, puis élargit si tout va bien."
    phrase: "Par paliers."
  - affirmation: "La livraison progressive dispense de surveiller."
    reponse: faux
    explication: "Deux versions coexistent : les données doivent convenir aux deux."
    phrase: "Sans mesure à chaque palier, avancer par étapes ne sert à rien."
---

## Définition

La **livraison progressive** expose une nouveauté à une petite part, puis élargit si tout va bien.

## Analogie

Goûter avant de servir toute la salle.

## En pratique

```yaml
strategy:
  canary:
    steps:
      - setWeight: 5
      - pause: {}
```

## Pièges courants

- Sans mesure à chaque palier, avancer par étapes ne sert à rien.
- Deux versions coexistent : les données doivent convenir aux deux.

## À retenir

- Par paliers.
- Avec des mesures.
