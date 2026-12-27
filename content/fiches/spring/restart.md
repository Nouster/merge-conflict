---
mot: RESTART
titre: "Redémarrage à chaud"
niveau: 1
voir_aussi: ["MONITOR", "CLEAN"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "DevTools exclut son redémarrage des jars de production."
    reponse: vrai
    explication: "Il est pensé pour le développement local."
    phrase: "Pour le développement"
  - affirmation: "DevTools relance la JVM à chaque requête HTTP."
    reponse: faux
    explication: "Il se déclenche sur changement de fichier, pas sur requête."
    phrase: "Il redémarre aussi l'application en production."
---

## Définition

Le **redémarrage** de DevTools relance le contexte Spring dès qu'une classe change, sans relancer à la main.

## Analogie

Comme une page web qui se recharge dès qu'on enregistre le texte.

## En pratique

```properties
# désactive le redémarrage automatique de DevTools
spring.devtools.restart.enabled=false
```

## Pièges courants

- Il redémarre aussi l'application en production.
- Il recompile le code source à chaque requête HTTP.

## À retenir

- Pour le développement
- Vient de spring-boot-devtools
