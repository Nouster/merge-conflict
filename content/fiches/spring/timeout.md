---
mot: TIMEOUT
titre: "Timeout (délai d'attente)"
niveau: 2
voir_aussi: ["RETRY", "THROTTLE"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un client HTTP sans délai peut bloquer un thread indéfiniment."
    reponse: vrai
    explication: "Sans borne, la réponse attendue peut ne jamais arriver."
    phrase: "Un délai borne l'attente, pas le traitement."
  - affirmation: "Un timeout garantit que le serveur a arrêté son traitement."
    reponse: faux
    explication: "Le client abandonne l'attente, le serveur peut continuer."
    phrase: "Un timeout n'annule pas forcément le travail côté serveur."
---

## Définition

Durée maximale accordée à une opération avant qu'elle soit **abandonnée** avec une erreur.

## Analogie

Comme un guichet qui ferme après dix minutes d'attente sans réponse.

## En pratique

```properties
# délai max d'une requête asynchrone, en millisecondes
spring.mvc.async.request-timeout=5000
```

## Pièges courants

- Un timeout n'annule pas forcément le travail côté serveur.
- Sans délai configuré, un appel peut attendre indéfiniment.

## À retenir

- Un délai borne l'attente, pas le traitement.
- Toujours régler un délai sur les appels sortants.
