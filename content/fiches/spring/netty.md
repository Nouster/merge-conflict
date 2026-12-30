---
mot: NETTY
titre: "Netty"
niveau: 3
voir_aussi: ["REACTOR", "SELECTOR"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Netty est un cadre réseau asynchrone."
    reponse: vrai
    explication: "Il n'immobilise pas le thread pendant les I/O."
    phrase: "Netty est non bloquant"
  - affirmation: "Netty bloque un thread par connexion."
    reponse: faux
    explication: "Il est non bloquant, avec peu de threads."
    phrase: "Bloquer un de ses threads : quelques-uns servent toutes les connexions."
---

## Définition

Cadre réseau **asynchrone et non bloquant** sur lequel s'appuie le serveur par défaut de WebFlux. Il gère les connexions avec peu de threads.

## Analogie

Un service de livraison qui traite des milliers de commandes sans attendre chacune.

## En Java

```java
public void connexion(Channel canal) {
    canal.writeAndFlush("pong"); // envoie sans bloquer le thread
}
```

## Pièges courants

- Le confondre avec Tomcat : Netty est le serveur par défaut de WebFlux, pas de Spring MVC.
- Bloquer un de ses threads : quelques-uns servent toutes les connexions.

## À retenir

- Netty est non bloquant
- WebFlux l'utilise par défaut sous Boot
