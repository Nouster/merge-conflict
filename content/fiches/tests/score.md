---
mot: SCORE
titre: "Score de mutation et notes d'audit"
niveau: 3
voir_aussi: [MUTATION, COVERAGE, METRIC, THRESHOLD]
docs:
  - titre: "PIT – Basic concepts"
    url: https://pitest.org/quickstart/basic_concepts/
defis:
  - affirmation: "La couverture indique le code exécuté, pas le code vérifié."
    reponse: vrai
    explication: "Une ligne peut tourner sans assertion."
    phrase: "La couverture dit ce qui est exécuté."
  - affirmation: "Le score de mutation et la couverture de lignes mesurent la même chose."
    reponse: faux
    explication: "Ce sont deux mesures."
    phrase: "Confondre score de mutation et couverture de lignes."
---

## Définition

Un score **résume une qualité en un nombre**. Le score de mutation est la part des mutants détectés par les tests, plus exigeante que la couverture de lignes.

## Analogie

Une note de contrôle : utile pour se situer, mais elle ne dit pas où sont les fautes.

## En pratique

```text
>> Generated 40 mutations Killed 30 (75%)
>> Mutations with no coverage 4. Test strength 83%

score de mutation = 30 tués / 40 générés
force des tests   = 30 tués / 36 couverts
```

## Pièges courants

- Viser le chiffre au lieu de tester les comportements utiles.
- Confondre score de mutation et couverture de lignes.

## À retenir

- La couverture dit ce qui est exécuté.
- Le score de mutation dit ce qui est réellement vérifié.
