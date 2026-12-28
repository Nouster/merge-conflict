---
mot: DYNAMIC
titre: "Propriété dynamique"
niveau: 2
voir_aussi: ["DOCKER", "MOCKED"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Une propriété dynamique est évaluée au démarrage du contexte."
    reponse: vrai
    explication: "Sa valeur peut venir d'un service lancé pour le test."
    phrase: "Elle est déclarée en static dans la classe de test"
  - affirmation: "Une propriété dynamique est figée dans le code Java."
    reponse: faux
    explication: "Son fournisseur est appelé au moment où le contexte démarre."
    phrase: "Oublier `static` sur la méthode `@DynamicPropertySource` : le test échoue."
---

## Définition

Propriété de test **calculée au démarrage** du contexte, par exemple un port fourni par un conteneur. Elle s'enregistre avec `@DynamicPropertySource`.

## Analogie

Une adresse de remplacement donnée le jour même, au moment où l'on en a besoin.

## En Java

```java
@DynamicPropertySource
static void config(DynamicPropertyRegistry reg) {
    reg.add("app.port", () -> 8080); // valeur calculée au démarrage
}
```

## Pièges courants

- Écrire le port en dur : celui du conteneur de test change à chaque lancement.
- Oublier `static` sur la méthode `@DynamicPropertySource` : le test échoue.

## À retenir

- Elle est déclarée en static dans la classe de test
- Elle connecte Spring à un service lancé pour le test
