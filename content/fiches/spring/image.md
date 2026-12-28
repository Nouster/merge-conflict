---
mot: IMAGE
titre: "Image (conteneur)"
niveau: 3
voir_aussi: ["PINNING", "WEB"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Une image de conteneur est un modèle, lancé ensuite en conteneur."
    reponse: vrai
    explication: "Chaque conteneur en est une instance."
    phrase: "Une image est figée, un conteneur en est une instance"
  - affirmation: "Une image est modifiée par son conteneur en cours."
    reponse: faux
    explication: "L'image reste figée, le conteneur écrit dans sa couche."
    phrase: "Une image est figée, un conteneur en est une instance"
---

## Définition

Modèle figé d'un conteneur, qui contient l'application et ses dépendances. Avec `spring-boot:build-image`, Boot la construit **sans Dockerfile**, via des buildpacks.

## Analogie

Un moule : on en tire autant de copies identiques qu'on veut.

## En pratique

```bash
# construit l'image OCI de l'application
mvn spring-boot:build-image
```

## Pièges courants

- Y mettre un mot de passe : quiconque a l'image peut le lire.
- Vouloir modifier une image : on en construit une nouvelle.

## À retenir

- Une image est figée, un conteneur en est une instance
- build-image ne demande pas de Dockerfile
