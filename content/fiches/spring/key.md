---
mot: KEY
titre: "Clé de configuration"
niveau: 1
voir_aussi: ["PREFIX", "PLACEHOLDER"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Dans server.port=8081, server.port est la clé."
    reponse: vrai
    explication: "C'est la partie à gauche du signe égal."
    phrase: "Nom de la propriété"
  - affirmation: "Dans server.port=8081, 8081 est la clé."
    reponse: faux
    explication: "8081 est la valeur ; server.port est la clé."
    phrase: "Confondre clé et valeur : dans `server.port=8081`, la clé est `server.port`."
---

## Définition

Une **clé** est le nom d'une propriété, comme `server.port`, qui reçoit une valeur.

## Analogie

Comme l'étiquette d'un tiroir qui indique ce qu'il contient.

## En pratique

```properties
# la clé est server.port, la valeur 8081
server.port=8081
```

## Pièges courants

- Confondre clé et valeur : dans `server.port=8081`, la clé est `server.port`.
- Mélanger les écritures : la forme conseillée est en minuscules avec des tirets.

## À retenir

- Nom de la propriété
- Les tirets et la casse sont tolérés par Spring
