---
mot: CACHE
titre: Cache de build
niveau: 2
voir_aussi: [RUNNER, IMAGE, MAVEN]
docs:
  - titre: GitHub Docs – Caching dependencies to speed up workflows
    url: https://docs.github.com/en/actions/using-workflows/caching-dependencies-to-speed-up-workflows
defis:
  - affirmation: "Une clé de cache qui ne change jamais est idéale."
    reponse: faux
    explication: "On garde des dépendances périmées."
    phrase: "Une clé qui ne change jamais : on garde des dépendances périmées."
  - affirmation: "On peut jeter un cache sans risque."
    reponse: vrai
    explication: "Il évite seulement de refaire un travail."
    phrase: "Un cache se jette sans risque."
---

## Définition

Un **cache** garde des fichiers d'une exécution à l'autre pour **ne pas refaire** un travail coûteux : dépendances Maven téléchargées, navigateurs de test, couches d'images Docker. Une **clé** (souvent l'empreinte d'un fichier comme `pom.xml`) décide si le cache est encore valable.

## Analogie

Garder les épices dans le placard plutôt que de les racheter à chaque recette ; on ne rachète que si la recette change d'ingrédients.

## En pratique

```yaml
- uses: actions/cache@v4
  with:
    path: ~/.m2/repository
    key: maven-${{ hashFiles('**/pom.xml') }}    # nouveau cache si le pom change
    restore-keys: maven-
- run: mvn -B verify
```

## Pièges courants

- Une clé qui ne change jamais : on garde des dépendances périmées.
- Mettre en cache des résultats de build qui devraient être recalculés.
- Mettre des secrets dans un cache partagé.

## À retenir

- Évite de refaire le travail coûteux.
- Une clé liée à ce qui invalide le cache.
- Un cache se jette sans risque.
