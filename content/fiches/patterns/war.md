---
mot: "WAR"
titre: "WAR"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un WAR se déploie dans un conteneur de servlets."
    reponse: vrai
    explication: "Comme Tomcat."
    phrase: "Serveur d'applications."
  - affirmation: "Un WAR se lance seul avec `java -jar` sans conteneur."
    reponse: faux
    explication: "En général non."
    phrase: "Embarquer deux fois le conteneur."
---

## Définition

Un **WAR** est une **archive web** déployée dans un conteneur.

## Analogie

Un colis pour un entrepôt.

## En Java

```java
class Web { /* shop.war : servlets et pages */ }
```

## Pièges courants

- Embarquer deux fois le conteneur.
- Le confondre avec le JAR.

## À retenir

- Serveur d'applications.
- `WEB-INF`.
