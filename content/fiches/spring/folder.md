---
mot: FOLDER
titre: "Dossier (folder)"
niveau: 1
voir_aussi: ["SCHEMA", "SQL"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "classpath:db/migration désigne un dossier de ressources."
    reponse: vrai
    explication: "C'est un chemin vers un répertoire du classpath."
    phrase: "Conteneur de fichiers"
  - affirmation: "Un dossier ne peut contenir qu'un seul fichier."
    reponse: faux
    explication: "Il regroupe autant d'entrées que nécessaire."
    phrase: "Un dossier est un fichier spécial."
---

## Définition

Un **dossier** (folder) regroupe des fichiers et d'autres dossiers ; Flyway y cherche ses migrations.

## Analogie

Comme une chemise cartonnée qui range des feuilles par thème.

## En pratique

```properties
# Flyway lit ses scripts dans ce dossier
spring.flyway.locations=classpath:db/migration
```

## Pièges courants

- Un dossier est un fichier spécial.
- Flyway ne lit que les dossiers à la racine du projet.

## À retenir

- Conteneur de fichiers
- Chemin relatif dans le projet
