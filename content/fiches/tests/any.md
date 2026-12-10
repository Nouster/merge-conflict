---
mot: ANY
titre: Argument any()
niveau: 2
voir_aussi: [MATCHER, WHEN, VERIFY]
docs:
  - titre: Mockito – ArgumentMatchers
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/ArgumentMatchers.html
defis:
  - affirmation: "`any()` vérifie que l'argument a le bon type."
    reponse: faux
    explication: "`any()` accepte tout, même `null` ; `any(Client.class)` vérifie le type."
    phrase: "`any(Client.class)` vérifie aussi le type."
  - affirmation: "`any()` est utile quand la valeur exacte de l'argument n'a pas d'importance pour le test."
    reponse: vrai
    explication: "On se concentre sur le reste."
    phrase: "`any()` accepte n'importe quel argument."
---

## Définition

`any()` est un **matcher joker** : il accepte **n'importe quel argument**. Il existe en versions typées : `anyInt()`, `anyString()`, `any(Client.class)`. On l'utilise quand la valeur précise ne compte pas pour ce test.

## Analogie

« Peu importe la taille » : le vendeur donne le même tee-shirt à tout le monde.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

class EnvoiTest {
    interface Mail { void envoyer(String a, String texte); }

    @Test
    void unMailEstParti() {
        Mail mail = mock(Mail.class);
        mail.envoyer("ada@ex.fr", "Bienvenue");
        verify(mail).envoyer(anyString(), anyString());   // n'importe quel texte
    }
}
```

## Pièges courants

- Mettre `any()` partout : le test ne vérifie plus les vraies valeurs.
- Mélanger `any()` et une valeur brute dans le même appel : Mockito refuse.

## À retenir

- `any()` accepte n'importe quel argument.
- `any(Client.class)` vérifie aussi le type.
