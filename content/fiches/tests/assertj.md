---
mot: ASSERTJ
titre: AssertJ
niveau: 3
voir_aussi: [MUTATION, BDD, CONTRAT]
docs:
  - titre: AssertJ – Documentation
    url: https://assertj.github.io/doc/
defis:
  - affirmation: "`assertThat(x);` seul vérifie que x est correct."
    reponse: faux
    explication: "Sans méthode de vérification enchaînée, il ne vérifie rien."
    phrase: "Oublier la vérification : `assertThat(x);` seul ne vérifie rien."
  - affirmation: "Avec AssertJ, tout commence par `assertThat(...)`."
    reponse: vrai
    explication: "On enchaîne ensuite les vérifications."
    phrase: "Tout commence par `assertThat(...)`."
---

## Définition

**AssertJ** est une bibliothèque d'assertions **fluides** pour Java : tout part de `assertThat(valeur)`, puis on enchaîne des vérifications qui se lisent comme une phrase. L'IDE propose les méthodes adaptées au type (chaîne, liste, exception…), et les messages d'échec sont très détaillés.

## Analogie

Une check-list qu'on lit à voix haute : « la valise est fermée, pèse moins de 23 kg et contient le passeport ».

## En Java

```java
import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.util.List;
import org.junit.jupiter.api.Test;

class AssertJTest {
    @Test
    void verificationsFluides() {
        List<String> langages = List.of("Java", "Kotlin", "Scala");

        assertThat(langages)
            .hasSize(3)
            .contains("Java")
            .doesNotContain("COBOL")
            .allMatch(l -> !l.isBlank());

        assertThat("Merge Conflict").startsWith("Merge").endsWith("Conflict");

        assertThatThrownBy(() -> List.of().get(0))
            .isInstanceOf(IndexOutOfBoundsException.class);
    }
}
```

## Pièges courants

- Oublier la vérification : `assertThat(x);` seul ne vérifie rien.
- Mélanger les `assertThat` de plusieurs bibliothèques (Hamcrest, AssertJ) dans un même fichier.
- Écrire des chaînes interminables : mieux vaut plusieurs assertions claires.

## À retenir

- Tout commence par `assertThat(...)`.
- On enchaîne les vérifications, l'IDE propose les bonnes.
- Messages d'échec détaillés.
