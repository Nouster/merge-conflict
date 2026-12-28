---
mot: BOOT
titre: "Spring Boot"
niveau: 2
voir_aussi: ["SUITE", "THEN"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Spring Boot peut lancer une application depuis un jar exécutable."
    reponse: vrai
    explication: "Le serveur est embarqué dans le jar."
    phrase: "Auto-configuration"
  - affirmation: "Spring Boot ne peut pas démarrer de serveur web."
    reponse: faux
    explication: "Il embarque un serveur comme Tomcat par défaut."
    phrase: "Croire que Spring Boot remplace Spring : il le configure."
---

## Définition

**Spring Boot** ajoute au framework Spring une configuration automatique et un serveur embarqué, pour démarrer vite.

## Analogie

Comme un meuble livré déjà monté : il ne reste qu'à poser la pièce.

## En pratique

```bash
# lance une appli Spring Boot à partir de son jar
java -jar demo.jar
```

## Pièges courants

- Croire que Spring Boot remplace Spring : il le configure.
- Chercher un fichier XML à remplir : Boot s'en passe.

## À retenir

- Auto-configuration
- Serveur embarqué
