---
mot: REPOSITORY
titre: Repository
niveau: 3
voir_aussi: [INJECTION, MVC, ARCHITECTURE]
docs:
  - titre: Martin Fowler – Repository (Catalog of Patterns of Enterprise Application Architecture)
    url: https://martinfowler.com/eaaCatalog/repository.html
defis:
  - affirmation: "Un repository peut exposer des `ResultSet` dans son interface."
    reponse: faux
    explication: "Les détails de stockage doivent rester cachés."
    phrase: "Laisser fuir des détails de stockage (requêtes SQL, `ResultSet`) dans l'interface."
  - affirmation: "Un repository se remplace facilement par une version en mémoire dans les tests."
    reponse: vrai
    explication: "Le métier dépend de son interface."
    phrase: "Facile à remplacer par une version en mémoire dans les tests."
---

## Définition

Un **Repository** se comporte comme une **collection d'objets métier** (`save`, `findById`, `findAll`…) et cache la façon dont ils sont stockés : base SQL, fichier, mémoire, API. Le code métier ne parle qu'à l'interface. Spring Data va plus loin : il génère l'implémentation d'une interface qui hérite de `JpaRepository`.

## Analogie

Une bibliothécaire : on lui demande un livre par sa cote, et elle le rapporte, sans qu'on sache s'il était en rayon, en réserve ou dans une autre bibliothèque.

## En Java

```java
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

record Client(long id, String nom) { }

interface Clients {
    Optional<Client> parId(long id);
    void enregistrer(Client c);
}

// Implémentation en mémoire (tests) ; une autre utilisera JDBC ou JPA
class ClientsEnMemoire implements Clients {
    private final Map<Long, Client> donnees = new HashMap<>();
    public Optional<Client> parId(long id) { return Optional.ofNullable(donnees.get(id)); }
    public void enregistrer(Client c) { donnees.put(c.id(), c); }
}

class ServiceFidelite {
    private final Clients clients;   // ne sait pas où sont stockés les clients

    ServiceFidelite(Clients clients) { this.clients = clients; }

    String accueil(long id) {
        return clients.parId(id).map(c -> "Bonjour " + c.nom()).orElse("Bienvenue !");
    }
}
```

## Pièges courants

- Laisser fuir des détails de stockage (requêtes SQL, `ResultSet`) dans l'interface.
- Créer une méthode par écran (`findClientsPourPageAccueil`) au lieu de méthodes métier.
- Mettre de la logique métier dans le repository.

## À retenir

- Une collection d'objets métier, stockage caché.
- Le métier dépend de l'interface.
- Facile à remplacer par une version en mémoire dans les tests.
