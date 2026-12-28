---
mot: SIDECAR
titre: "Sidecar"
niveau: 3
voir_aussi: ["MOUNT"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Un sidecar partage le réseau du pod avec l'application."
    reponse: vrai
    explication: "Les conteneurs d'un pod partagent l'adresse IP."
    phrase: "Même pod, même réseau"
  - affirmation: "Un sidecar tourne dans un pod distinct de l'application."
    reponse: faux
    explication: "Il est dans le même pod."
    phrase: "Le chercher dans un autre pod : il tourne dans le même que l'application."
---

## Définition

Conteneur **auxiliaire** placé à côté de l'application dans le même pod, qui partage son réseau.

## Analogie

Comme le side-car d'une moto : il voyage avec le pilote et l'aide.

## En pratique

```yaml
containers:
  - name: app
    image: monapp:1.0
  - name: proxy
    image: envoyproxy/envoy:v1.30
```

## Pièges courants

- Le chercher dans un autre pod : il tourne dans le même que l'application.
- Oublier ses ressources : il consomme aussi mémoire et processeur.

## À retenir

- Même pod, même réseau
- Proxy, logs, certificats
