---
mot: SETTING
titre: "Setting"
niveau: 1
voir_aussi: ["CONFIG", "ENV"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un réglage Spring Boot peut être défini dans application.properties."
    reponse: vrai
    explication: "Ce fichier porte les paramètres de l'application."
    phrase: "Un setting se règle hors du code"
  - affirmation: "Un réglage Spring Boot ne peut jamais changer sans recompiler."
    reponse: faux
    explication: "Les réglages externes se modifient sans recompilation."
    phrase: "L'écrire dans le code : il faut recompiler pour le changer."
---

## Définition

Valeur **configurable** qui règle le comportement d'un programme, souvent dans application.properties.

## Analogie

Comme le thermostat d'une maison, réglé sans changer la structure.

## En pratique

```properties
server.port=8080 # réglage du port
```

## Pièges courants

- L'écrire dans le code : il faut recompiler pour le changer.
- Croire qu'il faut tous les remplir : beaucoup ont une valeur par défaut.

## À retenir

- Un setting se règle hors du code
- Des valeurs par défaut existent
