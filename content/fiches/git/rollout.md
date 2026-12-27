---
mot: "ROLLOUT"
titre: "Déploiement progressif"
niveau: 2
voir_aussi: [CANARY, ROLE]
docs:
  - titre: "Documentation GitLab – Déploiement progressif"
    url: https://docs.gitlab.com/topics/release_your_application/
defis:
  - affirmation: "Un déploiement progressif touche tout le monde d'un coup."
    reponse: faux
    explication: "Il avance par paliers."
    phrase: "Passer à 100 % sans surveiller."
  - affirmation: "Des feature flags aident à le piloter."
    reponse: vrai
    explication: "La part d'utilisateurs augmente par étapes."
    phrase: "La part d'utilisateurs augmente par étapes."
---

## Définition

Un **rollout** est la **mise en service progressive** d'une version.

## Analogie

Ouvrir les portes du stade une par une.

## En pratique

```bash
gh workflow run deploy.yml -f pourcentage=10
```

## Pièges courants

- Passer à 100 % sans surveiller.
- Ne pas prévoir de retour arrière.

## À retenir

- La part d'utilisateurs augmente par étapes.
- On arrête si les erreurs montent.
