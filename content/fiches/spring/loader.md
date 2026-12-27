---
mot: LOADER
titre: "Loader (jar exécutable)"
niveau: 3
voir_aussi: ["WARMUP", "PINNING"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Un jar Boot embarque ses bibliothèques dans BOOT-INF/lib."
    reponse: vrai
    explication: "Le loader les charge depuis le jar."
    phrase: "Les dépendances restent imbriquées dans le jar"
  - affirmation: "Un jar Boot ne contient aucune bibliothèque."
    reponse: faux
    explication: "Il les embarque, imbriquées."
    phrase: "Le jar exécutable contient les dépendances à plat"
---

## Définition

Package de Spring Boot qui **charge les classes** d'un jar exécutable, dont les dépendances sont imbriquées dans `BOOT-INF/lib`. Il lance ensuite `main`.

## Analogie

Un coffret qui ouvre lui-même les compartiments au bon moment.

## En pratique

```bash
# lance le jar exécutable, avec son loader intégré
java -jar app.jar
```

## Pièges courants

- Le jar exécutable contient les dépendances à plat
- Il faut décompresser le jar pour le lancer

## À retenir

- Les dépendances restent imbriquées dans le jar
- java -jar suffit pour lancer l'application
