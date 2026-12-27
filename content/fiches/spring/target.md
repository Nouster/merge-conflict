---
mot: TARGET
titre: "target"
niveau: 1
voir_aussi: ["SRC", "JAR"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "La commande mvn clean supprime le dossier target."
    reponse: vrai
    explication: "Elle efface les fichiers générés précédemment."
    phrase: "target reçoit les sorties"
  - affirmation: "Le dossier target contient les sources du projet."
    reponse: faux
    explication: "Les sources sont dans src."
    phrase: "target est un dossier à versionner"
---

## Définition

Dossier de **sortie** où Maven range les fichiers produits : classes compilées et livrables.

## Analogie

Comme le carton de livraison où l'on range le produit fini.

## En pratique

```bash
mvn clean # supprime le dossier de sortie
```

## Pièges courants

- target est un dossier à versionner
- target contient les sources

## À retenir

- target reçoit les sorties
- mvn clean le vide
