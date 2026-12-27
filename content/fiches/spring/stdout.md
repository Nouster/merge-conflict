---
mot: STDOUT
titre: "Sortie standard (stdout)"
niveau: 1
voir_aussi: ["APPENDER", "ROOT"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "System.out écrit sur la sortie standard, stdout."
    reponse: vrai
    explication: "C'est le flux standard de sortie du programme."
    phrase: "Affiché par défaut dans la console"
  - affirmation: "Les erreurs passent toujours par stdout."
    reponse: faux
    explication: "Elles vont sur stderr, un flux séparé."
    phrase: "stdout sert aux messages d'erreur."
---

## Définition

**stdout** est le canal de sortie standard d'un programme, généralement affiché dans la console.

## Analogie

Comme le tableau blanc où le professeur écrit devant toute la salle.

## En pratique

```bash
# envoie la sortie standard dans un fichier
java -jar app.jar > app.log
```

## Pièges courants

- stdout sert aux messages d'erreur.
- stdout ne peut pas être redirigé.

## À retenir

- Affiché par défaut dans la console
- Les erreurs passent par stderr
