---
mot: RETROFIT
titre: "Retrofit"
niveau: 2
voir_aussi: [GSON, WEBCLIENT]
docs:
  - titre: "Site officiel Retrofit (Square)"
    url: https://square.github.io/retrofit/
defis:
  - affirmation: "Un appel Call ne part qu'au moment de execute() ou enqueue()."
    reponse: vrai
    explication: "Un Call décrit la requête ; l'envoi a lieu à execute() ou à enqueue()."
    phrase: "Un appel Call ne part qu'au moment de execute() ou enqueue()."
  - affirmation: "Retrofit exige qu'on écrive soi-même la classe qui implémente l'interface."
    reponse: faux
    explication: "Retrofit génère l'implémentation à l'exécution à partir des annotations."
    phrase: "Une interface Retrofit n'a pas d'implémentation écrite à la main : elle est générée à l'exécution."
---

## Définition

**Retrofit** génère, à partir d'une interface annotée (@GET, @POST), le code qui envoie les requêtes HTTP et lit les réponses.

## Analogie

Un standard téléphonique : on appelle un poste par son nom, le central établit la liaison.

## En pratique

```text
interface ApiProduits {
    @GET("produits/{id}")
    Call<Produit> lire(@Path("id") long id);
}
```

## Pièges courants

- Une interface Retrofit n'a pas d'implémentation écrite à la main : elle est générée à l'exécution.
- Un appel Call ne part qu'au moment de execute() ou enqueue().

## À retenir

- Retrofit = interface annotée, client HTTP généré.
- Les appels restent à lancer explicitement.
