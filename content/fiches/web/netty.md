---
mot: NETTY
titre: "Netty"
niveau: 2
voir_aussi: [JETTY, THREAD]
docs:
  - titre: "Site officiel Netty"
    url: https://netty.io/
defis:
  - affirmation: "Netty est un serveur d'applications qui fournit servlets et JSP."
    reponse: faux
    explication: "Netty est une bibliothèque réseau événementielle ; elle ne fournit ni servlets ni JSP."
    phrase: "Netty n'est pas un serveur d'applications : il ne fournit ni servlets ni JSP."
  - affirmation: "Bloquer un event loop Netty gèle toutes les connexions qu'il gère."
    reponse: vrai
    explication: "Un event loop gère plusieurs connexions ; le bloquer gèle toutes celles qu'il sert."
    phrase: "Bloquer un event loop Netty (sleep, JDBC) gèle toutes les connexions qu'il gère."
---

## Définition

**Netty** gère les connexions réseau de façon événementielle : quelques threads servent un grand nombre de connexions.

## Analogie

Un standardiste qui note chaque appel au lieu d'affecter un employé par communication.

## En pratique

```text
EventLoopGroup groupe = new NioEventLoopGroup();
ServerBootstrap serveur = new ServerBootstrap();
```

## Pièges courants

- Bloquer un event loop Netty (sleep, JDBC) gèle toutes les connexions qu'il gère.
- Netty n'est pas un serveur d'applications : il ne fournit ni servlets ni JSP.

## À retenir

- Netty = réseau asynchrone et événementiel, sans bloquer.
- Il est sous-jacent à plusieurs frameworks, comme WebFlux.
