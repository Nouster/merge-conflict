---
mot: SMOKE
titre: "Smoke test"
niveau: 1
voir_aussi: [LINTER, NOTES, POM]
docs:
  - titre: "GitLab Docs – Smoke test"
    url: https://docs.gitlab.com/ci/testing/
defis:
  - affirmation: "Un smoke test vérifie vite l'essentiel."
    reponse: vrai
    explication: "Il précède les tests plus longs."
    phrase: "Rapide et essentiel."
  - affirmation: "Un smoke test réussi prouve que tout fonctionne."
    reponse: faux
    explication: "Un smoke test lent perd son intérêt."
    phrase: "Il ne prouve pas que tout marche : seulement que rien d'évident n'est cassé."
---

## Définition

Un **smoke test** vérifie en quelques secondes que l'essentiel fonctionne. Il précède les tests plus longs.

## Analogie

Brancher l'appareil et guetter la fumée.

## En pratique

```bash
curl -fsS https://staging.example.com/health
```

## Pièges courants

- Il ne prouve pas que tout marche : seulement que rien d'évident n'est cassé.
- Un smoke test lent perd son intérêt.

## À retenir

- Rapide et essentiel.
- Juste après un déploiement.
