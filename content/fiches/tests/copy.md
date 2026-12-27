---
mot: COPY
titre: "Copie défensive"
niveau: 2
voir_aussi: [ISOLATION, SAME, ARRAY, FINAL]
docs:
  - titre: "Javadoc – List"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html
defis:
  - affirmation: "`Collections.unmodifiableList` reste une vue de l'original."
    reponse: vrai
    explication: "Ses changements restent visibles."
    phrase: "Confondre avec `Collections.unmodifiableList`, simple vue de l'original."
  - affirmation: "`List.copyOf` duplique aussi les objets contenus dans la liste."
    reponse: faux
    explication: "La copie est superficielle."
    phrase: "Croire que les objets contenus sont dupliqués eux aussi."
---

## Définition

Une copie défensive **duplique une collection pour que les changements de l'original ne se propagent pas**. `List.copyOf` renvoie en plus une liste non modifiable.

## Analogie

Annoter une photocopie pour garder le document d'origine intact.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Demo {
    int taille() {
        List<String> source = new ArrayList<>(List.of("a"));
        List<String> copie = List.copyOf(source); // copie superficielle
        source.add("b");
        return copie.size(); // 1
    }
}
```

## Pièges courants

- Croire que les objets contenus sont dupliqués eux aussi.
- Confondre avec `Collections.unmodifiableList`, simple vue de l'original.

## À retenir

- La copie est superficielle.
- `copyOf` refuse les éléments `null`.
