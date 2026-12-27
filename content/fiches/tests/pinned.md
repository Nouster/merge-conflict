---
mot: PINNED
titre: "Version épinglée"
niveau: 2
voir_aussi: [MODULE, PACKAGE, STABLE, BUILD]
docs:
  - titre: "npm – package.json"
    url: https://docs.npmjs.com/cli/configuring-npm/package-json
defis:
  - affirmation: "`^29.7.0` accepte des versions plus récentes."
    reponse: vrai
    explication: "C'est un intervalle."
    phrase: "Confondre `^29.7.0`, qui accepte des versions plus récentes, avec une version exacte."
  - affirmation: "Une version épinglée n'a plus jamais besoin de mise à jour."
    reponse: faux
    explication: "Les correctifs restent utiles."
    phrase: "Figer une version et ne plus jamais la mettre à jour."
---

## Définition

Une dépendance est pinned quand **sa version exacte est imposée**, sans intervalle. Les builds et les tests utilisent alors la même version d'une machine à l'autre.

## Analogie

Une recette qui nomme la marque et le format précis, et non « un peu de farine ».

## En pratique

```json
{
  "devDependencies": {
    "jest": "29.7.0",
    "eslint": "^9.0.0"
  }
}
```

## Pièges courants

- Confondre `^29.7.0`, qui accepte des versions plus récentes, avec une version exacte.
- Figer une version et ne plus jamais la mettre à jour.

## À retenir

- Version exacte : sans `^` ni `~`.
- Mettre à jour volontairement, avec les tests.
