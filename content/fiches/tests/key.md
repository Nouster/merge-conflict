---
mot: KEY
titre: "Key"
niveau: 1
voir_aussi: [VALUE, JSON, ITEM]
docs:
  - titre: "Javadoc – Map"
    url: https://docs.oracle.com/javase/8/docs/api/java/util/Map.html
defis:
  - affirmation: "`containsKey` teste la présence d'une clé."
    reponse: vrai
    explication: "C'est la méthode de `Map`."
    phrase: "`containsKey` teste sa présence."
  - affirmation: "Une même `Map` peut contenir deux fois la même clé."
    reponse: faux
    explication: "La seconde valeur remplace la première."
    phrase: "Réutiliser une clé existante : `put` remplace l'ancienne valeur."
---

## Définition

Une key, ou clé, est **l'identifiant qui permet de retrouver une valeur** dans une structure comme une `Map` ou un objet JSON. Chaque clé y est unique.

## Analogie

Le numéro d'un vestiaire : on le présente pour récupérer son manteau.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertTrue;
import java.util.Map;
import org.junit.jupiter.api.Test;

class CleTest {
    @Test
    void contientLId() {
        assertTrue(Map.of("id", 42).containsKey("id")); // clé présente
    }
}
```

## Pièges courants

- Réutiliser une clé existante : `put` remplace l'ancienne valeur.
- Déduire qu'une clé est absente parce que `get` renvoie `null`.

## À retenir

- Une clé mène à une seule valeur.
- `containsKey` teste sa présence.
