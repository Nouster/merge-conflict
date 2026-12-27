---
mot: TAG
titre: "Tag"
niveau: 1
voir_aussi: [SKIP, SUITE, RUN]
docs:
  - titre: "Guide JUnit"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Un même test peut porter plusieurs tags."
    reponse: vrai
    explication: "L'annotation est répétable."
    phrase: "Un même test peut en porter plusieurs."
  - affirmation: "Poser un tag désactive le test."
    reponse: faux
    explication: "Il le marque seulement pour le filtrage."
    phrase: "Croire qu'un tag désactive le test : il ne fait que le marquer."
---

## Définition

Un tag est une **étiquette posée sur des tests** pour les sélectionner ou les exclure au lancement. On peut ainsi garder les tests lents pour la nuit.

## Analogie

Les gommettes de couleur sur des cartons de déménagement : on sort d'abord les rouges.

## En Java

```java
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class ImportTest {
    @Test
    @Tag("slow") // étiquette pour filtrer
    void importeUnGrosVolume() {
    }
}
```

## Pièges courants

- Croire qu'un tag désactive le test : il ne fait que le marquer.
- Multiplier les orthographes d'une même étiquette.

## À retenir

- Un tag sert à filtrer.
- Un même test peut en porter plusieurs.
