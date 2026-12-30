---
mot: WAR
titre: "Packaging WAR"
niveau: 3
voir_aussi: ["CONTRACT", "KEYSTORE"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Un WAR est déployé dans un serveur d'applications externe."
    reponse: vrai
    explication: "Le serveur n'est pas inclus dans l'archive."
    phrase: "Déployé dans un serveur externe"
  - affirmation: "Un WAR se lance directement avec java -jar, sans serveur."
    reponse: faux
    explication: "C'est le rôle d'un jar exécutable."
    phrase: "Le jar exécutable embarque son serveur"
---

## Définition

Archive Java **déployée dans un serveur d'applications** externe, comme Tomcat.

## Analogie

Comme un meuble livré en kit qu'on monte dans l'appartement d'un autre.

## En pratique

```xml
<project>
  <packaging>war</packaging>
</project>
```

## Pièges courants

- Croire qu'il contient toujours son serveur : il se déploie d'habitude dans un Tomcat externe.
- Choisir un WAR par habitude : le jar exécutable suffit dans la plupart des cas.

## À retenir

- Déployé dans un serveur externe
- Le jar exécutable embarque son serveur
