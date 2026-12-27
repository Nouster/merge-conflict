---
mot: OKHTTP
titre: Client OkHttp
niveau: 2
voir_aussi: [BRUNO, FORMAT]
docs:
  - titre: Documentation officielle
    url: https://square.github.io/okhttp/
defis:
  - reponse: vrai
    affirmation: "OkHttp est une bibliothèque Java d'appels HTTP."
    explication: "C'est une bibliothèque, pas un framework de tests."
    phrase: "OkHttp est une bibliothèque Java d'appels HTTP."
  - reponse: faux
    affirmation: "OkHttp est un framework de tests d'API écrit en JavaScript."
    explication: "OkHttp est une bibliothèque Java d'appels HTTP."
    phrase: "Créer un client OkHttp pour chaque requête gaspille les connexions réutilisables."
---

## Définition

**OkHttp** est une bibliothèque Java pour envoyer des requêtes HTTP. Elle gère le pool de connexions et le cache, et sert de base à Retrofit.

## Analogie

C'est un facteur qui réutilise le même trajet au lieu de repartir de zéro à chaque livraison.

## En pratique

```text
OkHttpClient client = new OkHttpClient();
Request request = new Request.Builder().url("https://example.com").build();
Response response = client.newCall(request).execute();
System.out.println(response.code());
```

## Pièges courants

- Créer un client OkHttp pour chaque requête gaspille les connexions réutilisables.
- OkHttp ne décode pas le JSON à votre place ; il renvoie le corps brut.

## À retenir

- OkHttp est une bibliothèque Java d'appels HTTP.
- OkHttp réutilise les connexions d'un même client.
