---
mot: TARGET
titre: Dossier target
niveau: 2
voir_aussi: [MAVEN, BUILD, REPORTS]
docs:
  - titre: Maven – Standard directory layout
    url: https://maven.apache.org/guides/introduction/introduction-to-the-standard-directory-layout.html
defis:
  - affirmation: "Le contenu de `target` peut être régénéré à partir des sources."
    reponse: vrai
    explication: "Il ne contient que des productions du build."
    phrase: "Tout ce qui est dans `target` est généré."
  - affirmation: "Il faut versionner `target` dans Git."
    reponse: faux
    explication: "Les fichiers générés restent hors du dépôt."
    phrase: "Versionner `target` dans Git : ce sont des fichiers générés."
---

## Définition

`target` est le **dossier où Maven range tout ce qu'il produit** : classes compilées, archive et rapports de tests. Il se **régénère entièrement** à partir des sources.

## Analogie

Le plan de travail après la cuisine : on peut tout débarrasser, la recette permet de recommencer.

## En pratique

```bash
mvn clean test              # efface target puis relance les tests
ls target/surefire-reports  # rapports des tests unitaires
```

## Pièges courants

- Versionner `target` dans Git : ce sont des fichiers générés.
- Déboguer un vieux résultat sans `clean` : d'anciennes classes peuvent rester.

## À retenir

- Tout ce qui est dans `target` est généré.
- Les rapports Surefire s'y trouvent.
