---
mot: CANARY
titre: "Déploiement canari"
niveau: 3
voir_aussi: [ROLLBACK, METRICS]
docs:
  - titre: "MDN – Glossaire : Continuous integration"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Continuous_integration
defis:
  - affirmation: "Un canari est un test unitaire exécuté avant le déploiement."
    reponse: faux
    explication: "Il s'exécute sur du trafic réel, en production."
    phrase: "Croire qu'un canari est un test unitaire : il s'exécute sur du trafic réel."
  - affirmation: "Les métriques décident d'élargir ou de revenir en arrière."
    reponse: vrai
    explication: "Sans mesure, on ne peut pas juger la nouvelle version."
    phrase: "Les métriques décident d'élargir ou de revenir en arrière."
---

## Définition

Un **déploiement canari** envoie la nouvelle version à une petite part du trafic, puis élargit si les mesures restent bonnes. En cas de problème, seul un petit nombre d'utilisateurs est touché.

## Analogie

Le mineur qui descendait avec un oiseau : si l'oiseau réagit, on remonte avant que le danger ne s'étende.

## En pratique

```yaml
route:
  - version: v1
    weight: 95
  - version: v2
    weight: 5
```

## Pièges courants

- Croire qu'un canari est un test unitaire : il s'exécute sur du trafic réel.
- Élargir sans regarder les métriques : le canari ne sert qu'à comparer les mesures.

## À retenir

- Un canari expose une petite part du trafic à la nouvelle version.
- Les métriques décident d'élargir ou de revenir en arrière.
