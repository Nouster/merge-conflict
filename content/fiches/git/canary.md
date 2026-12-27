---
mot: "CANARY"
titre: "Version canari"
niveau: 2
voir_aussi: [ROLLOUT, CHANNEL]
docs:
  - titre: "Documentation GitLab – Version canari"
    url: https://docs.gitlab.com/user/project/canary_deployments/
defis:
  - affirmation: "Un canari remplace la version pour tous immédiatement."
    reponse: faux
    explication: "Seulement pour un échantillon."
    phrase: "Ne rien mesurer pendant l'essai."
  - affirmation: "Il limite l'impact d'un bug."
    reponse: vrai
    explication: "Peu d'utilisateurs d'abord."
    phrase: "Peu d'utilisateurs d'abord."
---

## Définition

Un déploiement **canary** expose la nouveauté à **une petite part** des utilisateurs d'abord.

## Analogie

Le canari des mineurs, qui alertait avant les autres.

## En pratique

```bash
gh workflow run deploy.yml -f cible=canary
```

## Pièges courants

- Ne rien mesurer pendant l'essai.
- Choisir un échantillon qui ne représente personne.

## À retenir

- Peu d'utilisateurs d'abord.
- On élargit si tout va bien.
