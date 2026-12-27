---
mot: CACHE
titre: "Cache de build et de tests"
niveau: 3
voir_aussi: [BUILD, GRADLE, PIPELINE, FLAKY]
docs:
  - titre: "Gradle – Build Cache"
    url: https://docs.gradle.org/current/userguide/build_cache.html
defis:
  - affirmation: "La clé d'un cache doit suivre ce qui influe sur le résultat."
    reponse: vrai
    explication: "Sinon on ressert un résultat périmé."
    phrase: "Sa clé doit dépendre de tout ce qui change le résultat."
  - affirmation: "Un test repris du cache vient forcément de tourner."
    reponse: faux
    explication: "Le résultat vient d'une exécution précédente."
    phrase: "Croire qu'un test repris du cache vient d'être exécuté."
---

## Définition

Un cache **garde un résultat déjà calculé pour ne pas le refaire**. En test, il évite de retélécharger les dépendances, de recompiler ou de redémarrer un contexte.

## Analogie

Un plat préparé d'avance : on le réchauffe au lieu de le recuisiner, à condition que la recette n'ait pas changé.

## En pratique

```yaml
steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-java@v4
    with:
      distribution: temurin
      java-version: 21
      cache: maven   # garde les dépendances entre deux exécutions
  - run: mvn -B verify
```

## Pièges courants

- Une clé de cache trop large ressert des résultats périmés.
- Croire qu'un test repris du cache vient d'être exécuté.

## À retenir

- Un cache échange de la mémoire contre du temps.
- Sa clé doit dépendre de tout ce qui change le résultat.
