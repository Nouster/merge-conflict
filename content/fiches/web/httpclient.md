---
mot: HTTPCLIENT
titre: HttpClient du JDK
niveau: 2
voir_aussi: [REQUETE, REPONSE, TIMEOUT]
docs:
  - titre: Oracle – java.net.http.HttpClient
    url: https://docs.oracle.com/en/java/javase/17/docs/api/java.net.http/java/net/http/HttpClient.html
defis:
  - affirmation: "Il faut une bibliothèque externe pour appeler une API en Java."
    reponse: faux
    explication: "Le JDK fournit `HttpClient` depuis Java 11."
    phrase: "`HttpClient` est fourni par le JDK depuis Java 11."
  - affirmation: "Un `HttpClient` se réutilise pour plusieurs requêtes."
    reponse: vrai
    explication: "On n'en crée pas un par appel."
    phrase: "Un même client se réutilise pour de nombreuses requêtes."
---

## Définition

**HttpClient** (`java.net.http`) est le client HTTP **intégré au JDK** depuis Java 11. On construit une requête, on l'envoie, on lit la réponse, en mode bloquant ou asynchrone. Un même client se **réutilise** pour de nombreuses requêtes.

## Analogie

Un téléphone de bureau fourni avec le poste : pas besoin d'en acheter un.

## En Java

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

class Exemple {
    static final HttpClient CLIENT = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(5))
            .build();

    static String livre() throws Exception {
        HttpRequest req = HttpRequest.newBuilder(URI.create("https://api.exemple.fr/livres/42"))
                .header("Accept", "application/json")
                .build();
        HttpResponse<String> rep = CLIENT.send(req, HttpResponse.BodyHandlers.ofString());
        return rep.body();
    }
}
```

## Pièges courants

- Créer un nouveau client à chaque requête.
- Oublier le délai d'expiration et bloquer un fil indéfiniment.

## À retenir

- `HttpClient` est fourni par le JDK depuis Java 11.
- Un même client se réutilise pour de nombreuses requêtes.
