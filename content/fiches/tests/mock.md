---
mot: MOCK
titre: Mock
niveau: 2
voir_aussi: [STUB, SPY, MOCKITO, DOUBLURE]
docs:
  - titre: Martin Fowler – Mocks Aren't Stubs
    url: https://martinfowler.com/articles/mocksArentStubs.html
  - titre: Javadoc – Mockito
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "Mocker une bibliothèque qu'on ne possède pas est un piège."
    reponse: vrai
    explication: "On passe par un adaptateur à soi."
    phrase: "Mocker des classes qu'on ne possède pas (une bibliothèque) au lieu d'un adaptateur à soi."
  - affirmation: "On mocke aussi les objets valeur comme `String` ou `LocalDate`."
    reponse: faux
    explication: "On utilise les vrais."
    phrase: "Mocker des objets valeur simples (`String`, `LocalDate`) : utiliser les vrais."
---

## Définition

Un **mock** est une doublure qui **vérifie les interactions** : on contrôle après coup qu'une méthode a bien été appelée, avec les bons arguments, le bon nombre de fois. On s'en sert quand l'effet attendu n'est pas une valeur de retour mais un appel vers un collaborateur (envoyer un mail, écrire un log…).

## Analogie

Un client mystère dans un restaurant : il commande comme un vrai client, mais il note tout ce que fait le serveur pour le rapporter ensuite.

## En Java

```java
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;

interface Horloge {
    int heure();
}

interface Notifieur {
    void envoyer(String message);
}

class Salutation {
    private final Horloge horloge;
    private final Notifieur notifieur;

    Salutation(Horloge horloge, Notifieur notifieur) {
        this.horloge = horloge;
        this.notifieur = notifieur;
    }

    String saluer(String nom) {
        String texte = (horloge.heure() < 18 ? "Bonjour " : "Bonsoir ") + nom;
        notifieur.envoyer(texte);
        return texte;
    }
}

class SalutationTest {
    @Test
    void envoieLeMessageUneFois() {
        Horloge horloge = mock(Horloge.class);
        Notifieur notifieur = mock(Notifieur.class);
        when(horloge.heure()).thenReturn(9);

        new Salutation(horloge, notifieur).saluer("Ada");

        verify(notifieur, times(1)).envoyer("Bonjour Ada"); // le mock vérifie l'appel
    }
}
```

## Pièges courants

- Vérifier chaque appel interne : le test devient fragile et casse au moindre refactoring.
- Mocker des classes qu'on ne possède pas (une bibliothèque) au lieu d'un adaptateur à soi.
- Mocker des objets valeur simples (`String`, `LocalDate`) : utiliser les vrais.

## À retenir

- Mock = vérifie *comment* on l'a appelé.
- À réserver aux effets de bord vers des collaborateurs.
- Vérifier peu de choses, mais les bonnes.
