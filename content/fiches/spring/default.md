---
mot: DEFAULT
titre: "Valeur par défaut"
niveau: 1
voir_aussi: ["EMBEDDED", "STORE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Le port 8080 est la valeur par défaut de Spring Boot."
    reponse: vrai
    explication: "Sans réglage, le serveur écoute sur 8080."
    phrase: "Appliquée si rien n'est dit"
  - affirmation: "Une valeur par défaut ne peut pas être remplacée."
    reponse: faux
    explication: "Elle peut toujours être surchargée par la configuration."
    phrase: "Peut être surchargée"
---

## Définition

Une valeur **par défaut** s'applique quand aucune valeur n'est fournie, par exemple le port 8080 de Spring Boot.

## Analogie

Comme la taille de police standard d'un traitement de texte.

## En pratique

```properties
# port utilisé si rien n'est précisé
server.port=8080
```

## Pièges courants

- La réécrire dans la configuration : c'est inutile si elle convient.
- La croire figée : il suffit de donner une autre valeur.

## À retenir

- Appliquée si rien n'est dit
- Peut être surchargée
