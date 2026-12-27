---
mot: CONTAINS
titre: "contains()"
niveau: 2
voir_aussi: [ASSERTION, ASSERT, ALL]
docs:
  - titre: "Javadoc – Collection"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collection.html
defis:
  - affirmation: "La méthode `contains` d'une liste compare les éléments avec `equals`."
    reponse: vrai
    explication: "Sans redéfinition, seule la même instance est trouvée."
    phrase: "La recherche dans une collection s'appuie sur `equals`."
  - affirmation: "Une assertion `contains` échoue si la liste a des éléments en plus."
    reponse: faux
    explication: "Elle tolère les autres éléments."
    phrase: "Utiliser `contains` quand la liste exacte est attendue : un intrus passe."
---

## Définition

**`contains`** vérifie qu'un élément **figure dans un ensemble** : collection, chaîne. En assertion, il tolère les autres éléments, contrairement à une égalité stricte.

## Analogie

Chercher un prénom sur une liste d'invités : peu importe qui d'autre est inscrit.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import org.junit.jupiter.api.Test;

class InvitesTest {
    @Test
    void adaEstInvitee() {
        List<String> noms = List.of("Ada", "Alan");
        assertTrue(noms.contains("Ada")); // Alan ne gêne pas
    }
}
```

## Pièges courants

- Utiliser `contains` quand la liste exacte est attendue : un intrus passe.
- Chercher un objet dont la classe ne redéfinit pas `equals`.

## À retenir

- `contains` : présence, pas égalité de la liste.
- La recherche dans une collection s'appuie sur `equals`.
