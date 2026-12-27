---
mot: BUILD
titre: Build
niveau: 2
voir_aussi: [MAVEN, GRADLE, TEST]
docs:
  - titre: Maven – Build lifecycle
    url: https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
defis:
  - affirmation: "Un test rouge doit faire échouer le build."
    reponse: vrai
    explication: "C'est ce qui protège le livrable."
    phrase: "Un test rouge doit le faire échouer."
  - affirmation: "Un build réussi en local le sera forcément partout."
    reponse: faux
    explication: "Versions et variables peuvent différer d'une machine à l'autre."
    phrase: "Croire qu'un build réussi en local le sera partout : l'environnement peut différer."
---

## Définition

Le **build** est la **chaîne automatisée qui transforme les sources en livrable** : compilation, tests, empaquetage. Un test en échec **arrête la chaîne** avant la livraison.

## Analogie

Une chaîne de montage avec un contrôle qualité : une pièce défectueuse stoppe la ligne.

## En pratique

```bash
mvn package        # compile, teste, puis empaquette
./gradlew build    # compile, vérifie et assemble
```

## Pièges courants

- Sauter les tests pour faire passer le build : le défaut part en production.
- Croire qu'un build réussi en local le sera partout : l'environnement peut différer.

## À retenir

- Le build enchaîne compilation, tests et empaquetage.
- Un test rouge doit le faire échouer.
