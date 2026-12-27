---
mot: TIMEOUT
titre: "Délai d'attente"
niveau: 3
voir_aussi: [DEPLOY, GITHUB, MANUAL]
docs:
  - titre: "Google SRE – Délai d'attente"
    url: https://sre.google/sre-book/addressing-cascading-failures/
defis:
  - affirmation: "Chaque appel réseau devrait avoir un délai maximal."
    reponse: vrai
    explication: "Un **timeout** abandonne une opération trop longue."
    phrase: "Borne l'attente."
  - affirmation: "Sans délai, un appel bloqué finit toujours vite."
    reponse: faux
    explication: "Trop court, il coupe des appels légitimes."
    phrase: "Sans délai, un appel bloqué ne rend jamais ses ressources."
---

## Définition

Un **timeout** abandonne une opération trop longue.

## Analogie

Raccrocher après trop de sonneries.

## En pratique

```bash
curl --max-time 5 https://api.example.com/health
```

## Pièges courants

- Sans délai, un appel bloqué ne rend jamais ses ressources.
- Trop court, il coupe des appels légitimes.

## À retenir

- Borne l'attente.
- Sur chaque appel.
