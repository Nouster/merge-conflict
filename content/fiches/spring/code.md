---
mot: CODE
titre: "Code HTTP"
niveau: 1
voir_aussi: ["INFO", "SELECT"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Un code 5xx indique une erreur côté serveur."
    reponse: vrai
    explication: "Le 5 signale un souci du serveur."
    phrase: "2xx = succès"
  - affirmation: "Un code 4xx indique une erreur du serveur."
    reponse: faux
    explication: "4xx désigne une erreur du client."
    phrase: "Renvoyer 200 pour une erreur : le client croit que tout va bien."
---

## Définition

Un **code de statut HTTP** est un nombre à trois chiffres : 2xx succès, 4xx erreur du client, 5xx erreur du serveur.

## Analogie

Comme le feu vert ou rouge qui indique si on peut passer.

## En pratique

```http
HTTP/1.1 404 Not Found
Content-Type: application/json
```

## Pièges courants

- Lire un 404 comme une panne : le serveur répond, mais la ressource n'existe pas.
- Renvoyer 200 pour une erreur : le client croit que tout va bien.

## À retenir

- 2xx = succès
- 5xx = le serveur a échoué
