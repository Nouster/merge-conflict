---
mot: JERSEY
titre: "Jersey"
niveau: 2
voir_aussi: [CONSUMES, SERVLET]
docs:
  - titre: "Jersey (projet Eclipse)"
    url: https://eclipse-ee4j.github.io/jersey/
defis:
  - affirmation: "Jersey n'est utilisable qu'avec Spring Boot."
    reponse: faux
    explication: "Jersey implémente JAX-RS et fonctionne seul, sans Spring."
    phrase: "Un @Path sur la classe et un autre sur la méthode s'additionnent dans l'URL."
  - affirmation: "Une ressource Jersey sans @Path n'est pas exposée et répond 404."
    reponse: vrai
    explication: "Sans route correspondante, le serveur ne trouve aucune ressource et renvoie 404."
    phrase: "Une ressource Jersey sans @Path n'est pas exposée : la requête renvoie 404."
---

## Définition

**Jersey** implémente JAX-RS : des classes annotées (@Path, @GET) deviennent des ressources REST.

## Analogie

Un standard d'accueil : il lit la demande et oriente vers le bon guichet.

## En pratique

```text
@Path("produits")
class ProduitsResource {
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public List<Produit> lister() { return List.of(); }
}
```

## Pièges courants

- Une ressource Jersey sans @Path n'est pas exposée : la requête renvoie 404.
- Un @Path sur la classe et un autre sur la méthode s'additionnent dans l'URL.

## À retenir

- Jersey = implémentation de référence de JAX-RS.
- Les annotations décrivent les routes et les formats.
