---
mot: TARGET
titre: Dossier target
niveau: 1
voir_aussi: [BUILD, JAR, MAVEN]
docs:
  - titre: Maven – Standard Directory Layout
    url: https://maven.apache.org/guides/introduction/introduction-to-the-standard-directory-layout.html
defis:
  - affirmation: "On commite le dossier `target/` dans Git."
    reponse: faux
    explication: "Il est recréé à chaque build, on l'ignore."
    phrase: "On ajoute `target/` au `.gitignore`."
  - affirmation: "`mvn clean` supprime le dossier `target/`."
    reponse: vrai
    explication: "On repart ainsi de zéro."
    phrase: "`mvn clean` supprime le dossier `target/`."
---

## Définition

`target/` est le dossier où **Maven range tout ce qu'il produit** : classes compilées, rapports de tests et livrable final. Il se recrée à chaque build.

## Analogie

L'établi en fin de journée : on y trouve l'objet fini, mais aussi les copeaux.

## En pratique

```bash
mvn clean package
ls target/                 # classes/  surefire-reports/  boutique-1.4.0.jar
echo "target/" >> .gitignore
```

## Pièges courants

- Le commiter : le dépôt se remplit de fichiers générés.
- Lire un vieux rapport dans `target/` sans avoir relancé le build.

## À retenir

- `mvn clean` supprime le dossier `target/`.
- On ajoute `target/` au `.gitignore`.
