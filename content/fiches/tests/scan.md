---
mot: SCAN
titre: "Scan"
niveau: 2
voir_aussi: [GRADLE, BUILD, REPORT]
docs:
  - titre: "Gradle – Build Scans"
    url: https://docs.gradle.org/current/userguide/build_scans.html
defis:
  - affirmation: "Un Build Scan aide à repérer les tests lents."
    reponse: vrai
    explication: "Il affiche les durées."
    phrase: "Utile pour comprendre un test lent ou en échec."
  - affirmation: "Un Build Scan corrige les tests en échec."
    reponse: faux
    explication: "C'est un rapport, rien de plus."
    phrase: "Croire que le scan corrige les problèmes qu'il montre."
---

## Définition

Un **scan** est **une exploration systématique** qui produit un inventaire. Avec Gradle, `--scan` publie un rapport en ligne du build : tâches, tests, durées et erreurs.

## Analogie

Le scanner d'un aéroport : tout le bagage est passé en revue et l'image se consulte à l'écran.

## En pratique

```bash
./gradlew test --scan   # publie un Build Scan et affiche son lien
```

## Pièges courants

- Publier un scan d'un projet privé sans vérifier les conditions d'utilisation.
- Croire que le scan corrige les problèmes qu'il montre.

## À retenir

- `--scan` décrit le build, il ne le modifie pas.
- Utile pour comprendre un test lent ou en échec.
