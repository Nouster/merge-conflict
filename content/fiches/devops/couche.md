---
mot: COUCHE
titre: Couche d'image
niveau: 2
voir_aussi: [IMAGE, CACHE, DOCKER]
docs:
  - titre: Documentation Docker – Layers
    url: https://docs.docker.com/build/guide/layers/
defis:
  - affirmation: "Un secret supprimé dans une couche suivante reste lisible dans l'image."
    reponse: vrai
    explication: "Une couche ne s'efface jamais vraiment."
    phrase: "Supprimer un secret dans une couche suivante : il reste lisible dans la couche où il a été ajouté."
  - affirmation: "Ce qui change souvent se place en haut du Dockerfile."
    reponse: faux
    explication: "En bas, pour garder le cache des couches du dessus."
    phrase: "Ce qui change souvent va en bas du Dockerfile."
---

## Définition

Une image est un empilement de **couches** : chaque instruction `RUN`, `COPY` ou `ADD` d'un Dockerfile en ajoute une. Une couche qui n'a pas changé est **réutilisée** au build suivant ; dès qu'une couche change, toutes celles du dessus sont reconstruites.

## Analogie

Un mille-feuille : si l'on change la crème du milieu, il faut refaire tout ce qui est posé au-dessus, pas la pâte du dessous.

## En pratique

```dockerfile
FROM maven:3.9-eclipse-temurin-21
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline     # couche réutilisée tant que pom.xml ne change pas
COPY src ./src
RUN mvn package -DskipTests
```

## Pièges courants

- Copier tout le code avant de télécharger les dépendances : la moindre modification relance tout le téléchargement.
- Supprimer un secret dans une couche suivante : il reste lisible dans la couche où il a été ajouté.

## À retenir

- Une instruction, une couche.
- Ce qui change souvent va en bas du Dockerfile.
- Une couche ne s'efface jamais vraiment.
