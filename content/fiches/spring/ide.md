---
mot: IDE
titre: "IDE"
niveau: 1
voir_aussi: ["ROOT", "DEV"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "On peut lancer une appli Spring avec mvn spring-boot:run sans IDE."
    reponse: vrai
    explication: "Maven suffit pour lancer l'application."
    phrase: "Éditeur et outils intégrés"
  - affirmation: "Un IDE est un serveur d'application."
    reponse: faux
    explication: "C'est un outil d'édition et de développement."
    phrase: "Croire l'IDE obligatoire : `mvn spring-boot:run` suffit pour lancer l'appli."
---

## Définition

Un **IDE** réunit éditeur, compilateur et débogueur dans un seul logiciel.

## Analogie

Comme un atelier de couture où machine, ciseaux et patrons sont au même endroit.

## En pratique

```bash
# lance le projet depuis le terminal, sans IDE
mvn spring-boot:run
```

## Pièges courants

- Croire l'IDE obligatoire : `mvn spring-boot:run` suffit pour lancer l'appli.
- Croire qu'il remplace Maven : le build doit marcher sans lui.

## À retenir

- Éditeur et outils intégrés
- Maven fonctionne sans IDE
