---
mot: "INJECT"
titre: "Injecter"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "L'injection permet de passer un faux objet en test."
    reponse: vrai
    explication: "La classe ne crée rien."
    phrase: "Le constructeur est la voie préférée."
  - affirmation: "Injecter signifie créer la dépendance dans la classe."
    reponse: faux
    explication: "C'est l'inverse."
    phrase: "Injecter un conteneur entier."
---

## Définition

**Injecter** une dépendance, c'est **la fournir de l'extérieur** au lieu de la créer dedans.

## Analogie

On vous apporte l'outil au lieu de vous le faire fabriquer.

## En Java

```java
interface Mail { void send(String s); }
class Signup {
    private final Mail mail;
    Signup(Mail mail) { this.mail = mail; }   // injectée
}
```

## Pièges courants

- Injecter un conteneur entier.
- Trop de paramètres au constructeur.

## À retenir

- Le constructeur est la voie préférée.
- Elle facilite les tests.
