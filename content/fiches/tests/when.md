---
mot: WHEN
titre: when (Mockito)
niveau: 2
voir_aussi: [STUB, MOCKITO, VERIFY]
docs:
  - titre: Javadoc – Mockito
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "Sans `when`, un mock Mockito renvoie 0, null ou false."
    reponse: vrai
    explication: "Des valeurs par défaut."
    phrase: "Oublier de programmer une réponse : un mock Mockito renvoie 0, null ou false par défaut."
  - affirmation: "`when(...)` s'utilise aussi sur une méthode `void`."
    reponse: faux
    explication: "Il faut `doThrow(...).when(objet).methode()`."
    phrase: "Écrire `when(...)` sur une méthode `void` : il faut `doThrow(...).when(objet).methode()`."
---

## Définition

**`when(...).thenReturn(...)`** programme la **réponse d'une doublure** : quand on l'appelle avec ces arguments, elle renvoie cette valeur. C'est ce qui fait d'une doublure un **stub**.

## Analogie

Laisser une réponse toute prête au standard téléphonique : « si on demande le prix, dis 20 euros ».

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;

interface Catalogue {
    int prix(String produit);
}

class Devis {
    private final Catalogue catalogue;
    Devis(Catalogue catalogue) { this.catalogue = catalogue; }
    int total(String produit, int quantite) { return catalogue.prix(produit) * quantite; }
}

class DevisTest {
    @Test
    void multiplieLePrixParLaQuantite() {
        Catalogue catalogue = mock(Catalogue.class);
        when(catalogue.prix("clavier")).thenReturn(20); // la réponse programmée
        assertEquals(60, new Devis(catalogue).total("clavier", 3));
    }
}
```

## Pièges courants

- Oublier de programmer une réponse : un mock Mockito renvoie 0, null ou false par défaut.
- Écrire `when(...)` sur une méthode `void` : il faut `doThrow(...).when(objet).methode()`.

## À retenir

- Programme la réponse d'une doublure.
- Sans `when`, Mockito renvoie 0 ou null.
