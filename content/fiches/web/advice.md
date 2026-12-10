---
mot: ADVICE
titre: "@ControllerAdvice"
niveau: 2
voir_aussi: [CONTROLEUR, STATUT, BADREQUEST]
docs:
  - titre: Spring – Controller Advice
    url: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-advice.html
defis:
  - affirmation: "Il faut un `try/catch` dans chaque méthode de contrôleur."
    reponse: faux
    explication: "Une classe advice gère les erreurs pour tous."
    phrase: "Une classe advice gère les erreurs de tous les contrôleurs."
  - affirmation: "Avec `@ExceptionHandler`, une exception devient une réponse HTTP propre."
    reponse: vrai
    explication: "Code et corps choisis."
    phrase: "`@ExceptionHandler` transforme une exception en réponse HTTP propre."
---

## Définition

Une classe annotée **@ControllerAdvice** (ou `@RestControllerAdvice`) gère les **erreurs** de tous les contrôleurs en un seul endroit. Chaque méthode `@ExceptionHandler` transforme un type d'exception en réponse HTTP : par exemple `LivreIntrouvable` en **404** avec un message clair.

## Analogie

Le service réclamations d'un magasin : tous les rayons y envoient les clients mécontents.

## En pratique

```http
GET /livres/999 HTTP/1.1

HTTP/1.1 404 Not Found
Content-Type: application/problem+json

{"title": "Livre introuvable", "status": 404}
```

## Pièges courants

- Répéter le même `try/catch` dans chaque contrôleur.
- Laisser une exception remonter jusqu'au client avec un 500 et la pile d'appels.

## À retenir

- Une classe advice gère les erreurs de tous les contrôleurs.
- `@ExceptionHandler` transforme une exception en réponse HTTP propre.
