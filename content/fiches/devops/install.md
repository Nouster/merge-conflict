---
mot: INSTALL
titre: mvn install
niveau: 1
voir_aussi: [PHASE, POM, LIVRABLE]
docs:
  - titre: Maven – Introduction to the Build Lifecycle
    url: https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
defis:
  - affirmation: "`mvn install` déploie l'appli sur le serveur."
    reponse: faux
    explication: "Il copie le livrable dans le dépôt local `~/.m2`."
    phrase: "`mvn install` copie le livrable dans le dépôt local `~/.m2`."
  - affirmation: "En CI, `mvn verify` suffit le plus souvent."
    reponse: vrai
    explication: "Personne n'a besoin du dépôt local de la machine."
    phrase: "En CI, `mvn verify` suffit le plus souvent."
---

## Définition

`mvn install` exécute tout le cycle jusqu'aux tests d'intégration, puis **copie le livrable dans le dépôt local** `~/.m2`. D'autres projets de la même machine peuvent alors l'utiliser comme dépendance.

## Analogie

Ranger un outil qu'on vient de fabriquer dans son propre atelier, pour s'en resservir.

## En pratique

```bash
mvn install                       # construit et range dans ~/.m2
ls ~/.m2/repository/fr/acme/boutique/1.4.0/
```

## Pièges courants

- Lancer `install` en CI par habitude : `verify` fait le même contrôle.
- Confondre avec `deploy`, qui publie vers un dépôt partagé.

## À retenir

- `mvn install` copie le livrable dans le dépôt local `~/.m2`.
- En CI, `mvn verify` suffit le plus souvent.
