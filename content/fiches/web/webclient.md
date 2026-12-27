---
mot: WEBCLIENT
titre: "WebClient"
niveau: 2
voir_aussi: [RETRY, STREAM]
docs:
  - titre: "Spring Framework"
    url: https://spring.io/projects/spring-framework
defis:
  - affirmation: "Appeler block() dans un thread réactif annule l'intérêt du non-bloquant."
    reponse: vrai
    explication: "block() attend la réponse et immobilise le thread, ce qui annule l'intérêt réactif."
    phrase: "Appeler .block() dans un thread réactif annule l'intérêt du non-bloquant."
  - affirmation: "Un WebClient envoie la requête dès qu'il est créé, même sans abonnement."
    reponse: faux
    explication: "Le traitement est paresseux : rien ne part tant qu'on ne s'abonne pas au Mono ou au Flux."
    phrase: "Un WebClient n'envoie rien tant qu'on ne s'abonne pas au Mono ou au Flux."
---

## Définition

**WebClient** envoie des requêtes HTTP sans bloquer le thread : la réponse arrive plus tard, sous forme de **Mono** ou de **Flux**.

## Analogie

Commander au comptoir d'un café puis aller s'asseoir : on est appelé quand la commande est prête.

## En pratique

```text
Mono<Utilisateur> utilisateur = client.get()
    .uri("/utilisateurs/1")
    .retrieve()
    .bodyToMono(Utilisateur.class);
```

## Pièges courants

- Appeler .block() dans un thread réactif annule l'intérêt du non-bloquant.
- Un WebClient n'envoie rien tant qu'on ne s'abonne pas au Mono ou au Flux.

## À retenir

- WebClient = client HTTP réactif de Spring.
- Il remplace RestTemplate, en mode maintenance.
