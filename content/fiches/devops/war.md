---
mot: WAR
titre: "Archive WAR"
niveau: 3
voir_aussi: [PLUGIN, TARGET, BINARY]
docs:
  - titre: "tomcat.apache.org – Archive WAR"
    url: https://tomcat.apache.org/tomcat-11.0-doc/deployer-howto.html
defis:
  - affirmation: "Un WAR se déploie dans un serveur d'applications."
    reponse: vrai
    explication: "Un **WAR** emballe une application web Java à déposer dans un serveur d'applications."
    phrase: "Application web Java."
  - affirmation: "Un WAR se lance toujours seul comme un JAR."
    reponse: faux
    explication: "La version du serveur doit convenir."
    phrase: "Un WAR n'est pas un JAR exécutable : il lui faut un conteneur de servlets."
---

## Définition

Un **WAR** emballe une application web Java à déposer dans un serveur d'applications.

## Analogie

Un module à glisser dans un meuble existant.

## En pratique

```xml
<packaging>war</packaging>
```

## Pièges courants

- Un WAR n'est pas un JAR exécutable : il lui faut un conteneur de servlets.
- La version du serveur doit convenir.

## À retenir

- Application web Java.
- Déployé dans Tomcat.
