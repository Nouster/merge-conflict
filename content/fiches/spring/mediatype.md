---
mot: MEDIATYPE
titre: "MediaType"
niveau: 3
voir_aussi: ["CONSUMES", "CONVERT"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "produces = MediaType.APPLICATION_JSON_VALUE annonce une réponse JSON."
    reponse: vrai
    explication: "Le client reçoit le bon Content-Type."
    phrase: "Type MIME = format du contenu"
  - affirmation: "MediaType sert à définir une table de base de données."
    reponse: faux
    explication: "Il décrit des formats de contenu."
    phrase: "Type MIME = format du contenu"
---

## Définition

Classe Spring qui décrit un **type MIME** comme `application/json`.

## Analogie

Comme l'étiquette « fragile » sur un colis : elle indique quel format attendre.

## En Java

```java
@GetMapping(value = "/users", produces = MediaType.APPLICATION_JSON_VALUE)
public List<User> users() { return List.of(); }
```

## Pièges courants

- Se tromper de type : `application/json` pour du JSON, `image/png` pour une image.
- Écrire le texte à la main : `MediaType.APPLICATION_JSON` évite les fautes.

## À retenir

- Type MIME = format du contenu
- produces décrit la réponse
