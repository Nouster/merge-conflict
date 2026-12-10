---
mot: MICROSERVICE
titre: Microservice
niveau: 3
voir_aussi: [MONOLITHE, BUS, SAGA, FRONTIERE]
docs:
  - titre: Martin Fowler – Microservices
    url: https://martinfowler.com/articles/microservices.html
defis:
  - affirmation: "Les microservices rendent une application plus simple."
    reponse: faux
    explication: "Ils ajoutent réseau, pannes partielles et données réparties."
    phrase: "Les microservices ajoutent réseau, pannes partielles et données réparties."
  - affirmation: "Chaque microservice a ses propres données."
    reponse: vrai
    explication: "Les autres n'y accèdent que par son API."
    phrase: "Chaque microservice a ses propres données."
---

## Définition

Un **microservice** est un petit service **déployé seul**, avec **ses propres données**, qui parle aux autres **par le réseau** (HTTP, messages). Chaque équipe peut livrer le sien sans attendre les autres ; en échange, il faut gérer réseau, pannes et cohérence entre bases.

## Analogie

Des food trucks plutôt qu'un restaurant : chacun a sa cuisine et ses horaires, mais il faut se coordonner pour un repas complet.

## En Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

class ClientStock {
    private final HttpClient http = HttpClient.newHttpClient();

    // Un autre service : on l'appelle par le réseau, et l'appel peut échouer
    String disponibilite(String produit) throws Exception {
        HttpRequest req = HttpRequest.newBuilder(URI.create("http://stock/produits/" + produit)).build();
        return http.send(req, HttpResponse.BodyHandlers.ofString()).body();
    }
}
```

## Pièges courants

- Découper en microservices une petite application : on paie la complexité sans le gain.
- Partager une même base entre plusieurs microservices : ils ne sont plus indépendants.

## À retenir

- Les microservices ajoutent réseau, pannes partielles et données réparties.
- Chaque microservice a ses propres données.
