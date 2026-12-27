---
mot: RESTCLIENT
titre: RestClient de Spring
niveau: 2
voir_aussi: [HTTP, CLIENT, RESPONSE, MOCK]
docs:
  - titre: Spring – REST Clients
    url: https://docs.spring.io/spring-framework/reference/integration/rest-clients.html
defis:
  - affirmation: "`MockRestServiceServer` simule le serveur."
    reponse: vrai
    explication: "Aucun appel réseau réel n'est émis."
    phrase: "`MockRestServiceServer` simule le serveur."
  - affirmation: "Les tests doivent appeler la vraie API pour être fiables."
    reponse: faux
    explication: "Cela les rend lents et instables."
    phrase: "Appeler la vraie API dans les tests : résultat lent et instable."
---

## Définition

`RestClient` est le **client HTTP synchrone à API fluide** de Spring, apparu en version 6.1. Il remplace avantageusement `RestTemplate` dans le code neuf et se teste en **simulant le serveur**.

## Analogie

Un guichet unique où l'on remplit sa demande étape par étape avant d'attendre la réponse.

## En pratique

```text
RestClient client = RestClient.builder().baseUrl("https://api.exemple.fr").build();

String corps = client.get()
    .uri("/produits/{id}", 1)
    .retrieve()          // 4xx et 5xx lèvent une exception par défaut
    .body(String.class);
```

## Pièges courants

- Oublier `retrieve()` : la chaîne ne lit pas la réponse.
- Appeler la vraie API dans les tests : résultat lent et instable.

## À retenir

- Cette API est fluide et synchrone.
- `MockRestServiceServer` simule le serveur.
