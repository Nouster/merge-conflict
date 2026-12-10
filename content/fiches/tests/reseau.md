---
mot: RESEAU
titre: Réseau (tests)
niveau: 3
voir_aussi: [WIREMOCK, FLAKY, INTEGRATION]
docs:
  - titre: Martin Fowler – Test Double
    url: https://martinfowler.com/bliki/TestDouble.html
defis:
  - affirmation: "Un test qui appelle une vraie API sur Internet est aussi fiable qu'un test local."
    reponse: faux
    explication: "Le réseau peut être lent ou coupé."
    phrase: "Le réseau rend les tests lents et instables."
  - affirmation: "On remplace une API externe par un faux serveur HTTP local pendant les tests."
    reponse: vrai
    explication: "Il répond toujours pareil."
    phrase: "On remplace une API externe par un faux serveur local."
---

## Définition

Le **réseau** est une source de **lenteur** et d'**instabilité** : une API externe peut être lente, en panne ou limitée. Les tests l'évitent : vraie base locale dans Docker, et **faux serveur HTTP** à la place des services externes.

## Analogie

Répéter un spectacle avec un enregistrement de l'orchestre : il ne sera jamais en retard.

## En Java

```java
import java.net.InetSocketAddress;
import com.sun.net.httpserver.HttpServer;

class FausseApi {
    // Un faux serveur HTTP local (inclus dans le JDK) qui répond toujours la même chose
    static HttpServer demarrer() throws Exception {
        HttpServer s = HttpServer.create(new InetSocketAddress(0), 0);
        s.createContext("/meteo", ech -> {
            byte[] r = "{\"temperature\": 12}".getBytes();
            ech.sendResponseHeaders(200, r.length);
            ech.getResponseBody().write(r);
            ech.close();
        });
        s.start();
        return s;
    }
}
```

## Pièges courants

- Appeler une vraie API externe dans les tests : ils échouent quand elle tombe.
- Oublier de tester les pannes réseau : délai dépassé, erreur 500.

## À retenir

- Le réseau rend les tests lents et instables.
- On remplace une API externe par un faux serveur local.
