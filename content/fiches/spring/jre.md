---
mot: JRE
titre: "JRE"
niveau: 3
voir_aussi: ["PHASES", "RESOURCE"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Un JRE suffit pour exécuter une application Java compilée."
    reponse: vrai
    explication: "Il contient la JVM et les bibliothèques d'exécution."
    phrase: "JRE pour exécuter, JDK pour développer"
  - affirmation: "Un JRE suffit pour compiler un programme Java."
    reponse: faux
    explication: "La compilation demande le JDK, qui contient javac."
    phrase: "Vouloir compiler avec un JRE : il faut un JDK."
---

## Définition

Environnement d'**exécution** Java : la machine virtuelle et les bibliothèques pour **lancer** une application. Il n'inclut pas le compilateur, contrairement au JDK.

## Analogie

Le lecteur de DVD : il lit le film, il ne le tourne pas.

## En pratique

```dockerfile
FROM eclipse-temurin:21-jre
COPY app.jar app.jar
# lance l'application au démarrage du conteneur
ENTRYPOINT ["java", "-jar", "app.jar"]
```

## Pièges courants

- Vouloir compiler avec un JRE : il faut un JDK.
- Confondre JRE et JVM : le JRE contient la JVM et les bibliothèques.

## À retenir

- JRE pour exécuter, JDK pour développer
- Une image JRE est plus légère
