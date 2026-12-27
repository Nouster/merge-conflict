---
mot: SIZE
titre: "Size (taille)"
niveau: 1
voir_aussi: [LENGTH, COUNT, ARRAY]
docs:
  - titre: "Javadoc – List"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html
defis:
  - affirmation: "La bonne taille ne garantit pas le bon contenu."
    reponse: vrai
    explication: "Deux listes de même taille peuvent différer."
    phrase: "La bonne taille ne garantit pas le bon contenu."
  - affirmation: "En Java, une liste donne son nombre d'éléments avec le champ `length`."
    reponse: faux
    explication: "On appelle `size()`."
    phrase: "Écrire `length` sur une liste : ce champ n'existe que sur les tableaux."
---

## Définition

**Size** désigne le **nombre d'éléments d'une collection** Java, obtenu avec `size()`. Un test le vérifie pour s'assurer qu'un ajout ou une suppression a bien eu lieu.

## Analogie

Compter les passagers d'un bus après un arrêt pour savoir qui est monté.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import java.util.ArrayList;
import org.junit.jupiter.api.Test;
class PanierTest {
  @Test void ajouteUnArticle() {
    var panier = new ArrayList<String>();
    panier.add("livre");
    assertEquals(1, panier.size()); // nombre d'éléments
  }
}
```

## Pièges courants

- Écrire `length` sur une liste : ce champ n'existe que sur les tableaux.
- Vérifier la taille seule, sans contrôler quels éléments sont présents.

## À retenir

- Liste : `size()`. Tableau : `length`.
- La bonne taille ne garantit pas le bon contenu.
