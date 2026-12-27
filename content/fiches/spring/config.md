---
mot: CONFIG
titre: "Configuration"
niveau: 1
voir_aussi: ["SETTING", "ENV"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "La configuration Spring Boot peut être chargée depuis des fichiers externes."
    reponse: vrai
    explication: "Elle est lue au démarrage sans recompilation."
    phrase: "La configuration se charge au démarrage"
  - affirmation: "La configuration Spring Boot ne peut être écrite qu'en XML."
    reponse: faux
    explication: "Elle peut aussi être écrite en properties ou en YAML."
    phrase: "La configuration est compilée dans le JAR"
---

## Définition

Ensemble de **réglages** externes, chargés au démarrage pour adapter le comportement sans recompiler.

## Analogie

Comme les réglages d'une machine à laver, choisis avant de lancer le cycle.

## En pratique

```yaml
app:
  nom: Chats # valeur lue au démarrage
```

## Pièges courants

- La configuration est compilée dans le JAR
- La configuration est toujours en XML

## À retenir

- La configuration se charge au démarrage
- Elle peut être externe
