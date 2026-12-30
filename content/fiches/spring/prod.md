---
mot: PROD
titre: "Prod"
niveau: 1
voir_aussi: ["SCRIPT", "PERSIST"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Un profil Spring Boot permet d'adapter la configuration à la prod."
    reponse: vrai
    explication: "Chaque environnement peut avoir ses propres réglages."
    phrase: "La prod sert les vrais utilisateurs"
  - affirmation: "Un environnement de dev doit contenir les vraies données clients."
    reponse: faux
    explication: "Les données réelles restent en prod, pas en développement."
    phrase: "Partager la base avec le développement : un essai peut effacer de vraies données."
---

## Définition

Environnement **réel** où le logiciel sert les vrais utilisateurs, distinct du développement et des tests.

## Analogie

Comme la scène d'un théâtre, par opposition à la salle de répétition.

## En pratique

```properties
# profil appliqué en environnement réel
spring.profiles.active=prod
```

## Pièges courants

- Tester directement en prod : une erreur touche de vrais utilisateurs.
- Partager la base avec le développement : un essai peut effacer de vraies données.

## À retenir

- La prod sert les vrais utilisateurs
- Les profils séparent les environnements
