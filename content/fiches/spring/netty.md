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
    phrase: "Netty est un serveur Spring MVC"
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

- Netty est un serveur Spring MVC
- Netty bloque un thread par connexion

## À retenir

- Netty est non bloquant
- WebFlux l'utilise par défaut sous Boot
