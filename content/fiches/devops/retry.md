---
mot: RETRY
titre: "Nouvel essai"
niveau: 1
voir_aussi: [TAG, BADGE, COMMIT]
docs:
  - titre: "GitLab Docs – Nouvel essai"
    url: https://docs.gitlab.com/ci/yaml/#retry
defis:
  - affirmation: "Un retry convient à une panne réseau passagère."
    reponse: vrai
    explication: "Il convient aux pannes passagères, comme le réseau."
    phrase: "Pour les pannes passagères."
  - affirmation: "Relancer un test instable le répare."
    reponse: faux
    explication: "Relancer un déploiement non répétable peut le doubler."
    phrase: "Relancer un test instable ne le répare pas : il faut le corriger."
---

## Définition

Un **retry** relance une étape échouée. Il convient aux pannes passagères, comme le réseau.

## Analogie

Recomposer un numéro occupé.

## En pratique

```yaml
test:
  retry: 2       # GitLab : deux essais de plus
  script: npm test
```

## Pièges courants

- Relancer un test instable ne le répare pas : il faut le corriger.
- Relancer un déploiement non répétable peut le doubler.

## À retenir

- Pour les pannes passagères.
- Jamais pour cacher un bug.
