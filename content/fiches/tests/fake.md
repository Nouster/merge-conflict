---
mot: FAKE
titre: Fake
niveau: 2
voir_aussi: [DOUBLURE, STUB, MOCK]
docs:
  - titre: Martin Fowler – Mocks Aren't Stubs
    url: https://martinfowler.com/articles/mocksArentStubs.html
defis:
  - affirmation: "Un fake et un stub sont la même doublure."
    reponse: faux
    explication: "Le fake implémente vraiment, le stub renvoie des réponses figées."
    phrase: "Le confondre avec un stub, qui renvoie des réponses figées sans rien implémenter."
  - affirmation: "Un fake est une vraie implémentation simplifiée, sans base ni réseau."
    reponse: vrai
    explication: "Par exemple un dépôt en mémoire."
    phrase: "Une vraie implémentation, simplifiée."
---

## Définition

Un **fake** est une doublure qui a une **vraie implémentation, simplifiée** : un dépôt en mémoire au lieu d'une base de données, par exemple. Il se comporte comme le vrai objet, en plus rapide.

## Analogie

Un simulateur de vol : on pilote vraiment, mais sans avion.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.HashMap;
import java.util.Map;
import org.junit.jupiter.api.Test;

interface DepotClient {
    void enregistrer(int id, String nom);
    String trouver(int id);
}

class DepotEnMemoire implements DepotClient { // le fake : une Map à la place de la base
    private final Map<Integer, String> clients = new HashMap<>();
    public void enregistrer(int id, String nom) { clients.put(id, nom); }
    public String trouver(int id) { return clients.get(id); }
}

class DepotTest {
    @Test
    void retrouveUnClientEnregistre() {
        DepotClient depot = new DepotEnMemoire();
        depot.enregistrer(1, "Ada");
        assertEquals("Ada", depot.trouver(1));
    }
}
```

## Pièges courants

- Un fake trop simple qui ne respecte plus le contrat du vrai objet : les tests passent, la prod casse.
- Le confondre avec un stub, qui renvoie des réponses figées sans rien implémenter.

## À retenir

- Une vraie implémentation, simplifiée.
- Rapide, sans base ni réseau.
