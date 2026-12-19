---
mot: PORT
titre: Port
niveau: 1
voir_aussi: [TOMCAT, PROPERTIES, ENDPOINT]
docs:
  - titre: Spring Boot – Customizing Embedded Web Servers
    url: https://docs.spring.io/spring-boot/how-to/webserver.html
defis:
  - affirmation: "Deux applications peuvent écouter sur le même port."
    reponse: faux
    explication: "Un port ne sert qu'à une application à la fois."
    phrase: "Lancer deux applications sur le même port : la seconde échoue (« Port already in use »)."
  - affirmation: "`server.port` change le port d'écoute."
    reponse: vrai
    explication: "8080 par défaut."
    phrase: "Un port, une application."
---

## Définition

Un **port** est le **numéro de porte** sur lequel l'application écoute le réseau. Boot prend `8080` par défaut ; on le change avec `server.port`.

## Analogie

Les numéros de portes d'un immeuble : même adresse, mais chaque service a la sienne.

## En pratique

```properties
server.port=8081
# http://localhost:8081/chats
```

## Pièges courants

- Lancer deux applications sur le même port : la seconde échoue (« Port already in use »).
- Utiliser un port sous 1024 sans droits : le système refuse.

## À retenir

- Un port, une application.
- `server.port` pour le changer.
