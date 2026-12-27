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
    phrase: "Un IDE est obligatoire pour lancer une appli Spring."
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

- Un IDE est obligatoire pour lancer une appli Spring.
- L'IDE remplace Maven.

## À retenir

- Éditeur et outils intégrés
- Maven fonctionne sans IDE
