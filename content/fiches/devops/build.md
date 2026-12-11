---
mot: BUILD
titre: Build
niveau: 1
voir_aussi: [PIPELINE, ARTEFACT, MAVEN, ETAPE]
docs:
  - titre: Apache Maven – Getting Started
    url: https://maven.apache.org/guides/getting-started/
defis:
  - affirmation: "Des dépendances sans version fixe font différer deux builds du même commit."
    reponse: vrai
    explication: "Le build n'est plus reproductible."
    phrase: "Des dépendances sans version fixe : deux builds du même commit diffèrent."
  - affirmation: "Sauter les tests dans le build est une bonne façon d'aller plus vite."
    reponse: faux
    explication: "Les tests font partie du build."
    phrase: "Les tests font partie du build."
---

## Définition

Le **build** transforme le code source en **livrable** : compilation, exécution des tests, assemblage (un `.jar`, une image, un site statique). Il doit être **automatique** et **reproductible** : la même commande donne le même résultat sur n'importe quelle machine, y compris en CI.

## Analogie

La cuisson en usine d'un plat préparé : à partir des mêmes ingrédients et de la même recette, on obtient exactement le même plat, emballé et prêt à livrer.

## En pratique

```bash
mvn clean package          # compile, teste, produit target/app.jar
java -jar target/app.jar
npm ci && npm run build    # le build de ce jeu : vérifications, tests, puis dist/
```

## Pièges courants

- Un build qui ne marche que sur le poste d'un développeur.
- Sauter les tests pour aller plus vite.
- Des dépendances sans version fixe : deux builds du même commit diffèrent.

## À retenir

- Source → livrable, automatiquement.
- Reproductible partout.
- Les tests font partie du build.
