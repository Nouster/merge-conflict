---
mot: JETTY
titre: "Jetty"
niveau: 2
voir_aussi: [NETTY, SERVLET]
docs:
  - titre: "Site officiel Jetty"
    url: https://jetty.org/
defis:
  - affirmation: "Jetty peut être embarqué directement dans une application Java."
    reponse: vrai
    explication: "Jetty est une bibliothèque : il se lance depuis le code, sans installation séparée."
    phrase: "Jetty et Tomcat implémentent les mêmes standards servlet, mais pas les mêmes réglages."
  - affirmation: "Jetty redémarre toujours sans erreur sur un port déjà occupé."
    reponse: faux
    explication: "Le port doit être libre ; sinon le démarrage échoue."
    phrase: "Un port déjà pris fait échouer le démarrage avec « Address already in use »."
---

## Définition

**Jetty** est un serveur HTTP et conteneur de servlets écrit en Java, qu'on peut embarquer directement dans son application.

## Analogie

Une petite cuisine intégrée au logement, au lieu d'un restaurant séparé qu'il faut rejoindre.

## En pratique

```text
Server serveur = new Server(8080);
serveur.start();
serveur.join();
```

## Pièges courants

- Jetty et Tomcat implémentent les mêmes standards servlet, mais pas les mêmes réglages.
- Un port déjà pris fait échouer le démarrage avec « Address already in use ».

## À retenir

- Jetty = serveur HTTP léger, embarquable.
- Il suit les standards servlet, comme Tomcat.
