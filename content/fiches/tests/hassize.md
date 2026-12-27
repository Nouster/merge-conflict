---
mot: HASSIZE
titre: "hasSize"
niveau: 3
voir_aussi: [ASSERT, SIZE, LENGTH, ARRAY]
docs:
  - titre: "AssertJ – Documentation"
    url: https://assertj.github.io/doc/
defis:
  - affirmation: "`containsExactly` vérifie à la fois les éléments et leur ordre."
    reponse: vrai
    explication: "La taille est donc couverte."
    phrase: "`containsExactly` vérifie aussi contenu et ordre."
  - affirmation: "Vérifier la taille suffit à prouver que le contenu est bon."
    reponse: faux
    explication: "Trois mauvais éléments passeraient."
    phrase: "Vérifier la taille seule alors que les éléments peuvent être faux."
---

## Définition

`hasSize` **vérifie le nombre d'éléments d'une collection, d'un tableau ou d'un texte**. En cas d'échec, AssertJ affiche le contenu, ce qui aide au diagnostic.

## Analogie

Compter les passagers et, s'il en manque, lire la liste des présents.

## En Java

```java
import static org.assertj.core.api.Assertions.assertThat;

import java.util.List;
import org.junit.jupiter.api.Test;

class PanierTest {
    @Test
    void contientTroisArticles() {
        List<String> panier = List.of("pain", "lait", "thé");
        assertThat(panier).hasSize(3); // le message montre la liste
    }
}
```

## Pièges courants

- Écrire `assertTrue(liste.size() == 3)` : l'échec ne dit ni la taille ni le contenu.
- Vérifier la taille seule alors que les éléments peuvent être faux.

## À retenir

- Préférer une assertion sur la collection elle-même.
- `containsExactly` vérifie aussi contenu et ordre.
