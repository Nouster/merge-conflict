---
mot: FATJAR
titre: Fat jar
niveau: 3
voir_aussi: [ARTEFACT, EMBARQUE, LAYER]
docs:
  - titre: Spring Boot – Executable Jars
    url: https://docs.spring.io/spring-boot/specification/executable-jar/index.html
defis:
  - affirmation: "Un jar ordinaire contient déjà toutes ses dépendances."
    reponse: faux
    explication: "Il faut le plugin de Boot pour les inclure."
    phrase: "Croire que le jar ordinaire se lance seul : il manque ses dépendances."
  - affirmation: "`java -jar app.jar` suffit avec un fat jar."
    reponse: vrai
    explication: "Boot sait lire les jars imbriqués."
    phrase: "Un jar, toutes les dépendances."
---

## Définition

Un **fat jar** est **un seul jar exécutable qui contient l'application et toutes ses dépendances**. Le plugin Maven ou Gradle de Spring Boot le produit ; `java -jar` suffit pour le lancer.

## Analogie

Une valise déjà faite avec tout dedans : on la prend et on part.

## En pratique

```bash
./mvnw package                      # le plugin Boot produit le fat jar
java -jar target/demo-0.0.1.jar     # tout est dedans, serveur compris
```

## Pièges courants

- Croire que le jar ordinaire se lance seul : il manque ses dépendances.
- Le rendre énorme avec des bibliothèques inutiles : l'image gonfle.

## À retenir

- Un jar, toutes les dépendances.
- Produit par le plugin Boot.
