---
mot: HEALTH
titre: "Contrôle de santé"
niveau: 1
voir_aussi: [REMOTE, STOP, DNS]
docs:
  - titre: "Docker Docs – Contrôle de santé"
    url: https://docs.docker.com/reference/dockerfile/#healthcheck
defis:
  - affirmation: "Un contrôle de santé doit rester rapide."
    reponse: vrai
    explication: "La plateforme réagit s'il échoue."
    phrase: "Une route qui dit si ça va."
  - affirmation: "Un port ouvert prouve que l'application répond bien."
    reponse: faux
    explication: "Un contrôle qui dépend de tout fait redémarrer pour rien."
    phrase: "Un port ouvert ne prouve pas que l'application répond."
---

## Définition

Un **contrôle de santé** interroge le service pour savoir s'il peut servir. La plateforme réagit s'il échoue.

## Analogie

Le médecin qui prend le pouls.

## En pratique

```bash
curl -fsS http://localhost:8080/health   # -f : échoue sur 500
```

## Pièges courants

- Un port ouvert ne prouve pas que l'application répond.
- Un contrôle qui dépend de tout fait redémarrer pour rien.

## À retenir

- Une route qui dit si ça va.
- Rapide et simple.
