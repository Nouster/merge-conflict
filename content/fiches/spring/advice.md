---
mot: ADVICE
titre: ControllerAdvice
niveau: 2
voir_aussi: [CONTROLLER, STATUT, VALIDATION]
docs:
  - titre: Spring Framework – Controller Advice
    url: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-advice.html
defis:
  - affirmation: "Chaque contrôleur doit gérer lui-même les erreurs, Spring n'offre aucun mécanisme commun."
    reponse: faux
    explication: "`@ControllerAdvice` centralise ce traitement pour tous les contrôleurs."
    phrase: "Dupliquer le même `try/catch` dans chaque contrôleur : un changement oblige à tout modifier."
  - affirmation: "`@ExceptionHandler` dans un `@ControllerAdvice` transforme une exception en réponse propre."
    reponse: vrai
    explication: "C'est l'usage classique."
    phrase: "Un seul endroit pour les erreurs."
---

## Définition

Un **`@ControllerAdvice`** est une classe qui **traite à un seul endroit les erreurs de tous les contrôleurs** : on y associe chaque exception à un statut et un message.

## Analogie

Le service réclamations d'un magasin : tous les rayons lui renvoient les incidents.

## En Java

```java
@RestControllerAdvice
class Erreurs {
    @ExceptionHandler(ChatIntrouvable.class)
    ResponseEntity<String> introuvable() { return ResponseEntity.status(404).body("inconnu"); }
}
```

## Pièges courants

- Dupliquer le même `try/catch` dans chaque contrôleur : un changement oblige à tout modifier.
- Laisser fuiter une trace d'erreur au client : le message doit rester sobre.

## À retenir

- Un seul endroit pour les erreurs.
- `@ExceptionHandler` associe exception et réponse.
