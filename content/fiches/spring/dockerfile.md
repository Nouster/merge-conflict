---
mot: DOCKERFILE
titre: Dockerfile
niveau: 3
voir_aussi: [LAYER, BUILDPACK, FATJAR]
docs:
  - titre: Docker – Dockerfile reference
    url: https://docs.docker.com/reference/dockerfile/
defis:
  - affirmation: "L'ordre des lignes d'un Dockerfile n'a aucune importance."
    reponse: faux
    explication: "Une ligne modifiée invalide le cache de toutes celles qui suivent."
    phrase: "Copier tout le code avant les dépendances : le cache est invalidé à chaque modification."
  - affirmation: "Un Dockerfile décrit, instruction par instruction, comment construire une image."
    reponse: vrai
    explication: "Chaque instruction forme une couche."
    phrase: "Une instruction, une couche."
---

## Définition

Un **Dockerfile** est la **recette d'une image de conteneur** : image de base, fichiers copiés, commande de lancement. Chaque instruction ajoute une couche, et l'ordre compte pour profiter du cache.

## Analogie

Une recette de cuisine : l'ordre des étapes décide du résultat.

## En pratique

```dockerfile
FROM eclipse-temurin:21-jre
COPY target/demo-0.0.1.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
```

## Pièges courants

- Copier tout le code avant les dépendances : le cache est invalidé à chaque modification.
- Lancer l'application en `root` : un accès compromis donne trop de droits.

## À retenir

- Une instruction, une couche.
- Les lignes stables d'abord.
