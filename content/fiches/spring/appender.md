---
mot: APPENDER
titre: "Appender"
niveau: 1
voir_aussi: ["STDOUT", "ROOT"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "ConsoleAppender écrit les logs dans la console."
    reponse: vrai
    explication: "C'est un appender prévu pour la console."
    phrase: "Sortie des logs"
  - affirmation: "Un appender ne peut écrire que dans un fichier."
    reponse: faux
    explication: "Il existe aussi pour la console et le réseau."
    phrase: "Le confondre avec le niveau de log : l'appender dit où écrire, pas quoi garder."
---

## Définition

Un **appender** reçoit les messages de log et les envoie vers une destination, comme la console ou un fichier.

## Analogie

Comme la boîte aux lettres qui reçoit le courrier et le range à la bonne adresse.

## En pratique

```xml
<configuration>
  <!-- écrit les logs dans la console -->
  <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender"/>
</configuration>
```

## Pièges courants

- Le confondre avec le niveau de log : l'appender dit où écrire, pas quoi garder.
- En créer un par classe : un même appender sert à toute l'application.

## À retenir

- Sortie des logs
- Configuré dans logback.xml
