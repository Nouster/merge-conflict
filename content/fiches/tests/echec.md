---
mot: ECHEC
titre: Échec d'un test
niveau: 1
voir_aussi: [ASSERTION, ROUGE, FAIL, BUG]
docs:
  - titre: JUnit 5 User Guide – Failed Assertions
    url: https://docs.junit.org/5.13.0/user-guide/#writing-tests-assertions
defis:
  - affirmation: "Échec et erreur d'un test désignent la même chose."
    reponse: faux
    explication: "Échec = assertion fausse ; erreur = exception imprévue."
    phrase: "Échec = assertion fausse ; erreur = exception imprévue."
  - affirmation: "Des tests rouges laissés sur la branche principale cachent les nouveaux échecs."
    reponse: vrai
    explication: "On ne les voit plus."
    phrase: "Laisser des tests rouges dans la branche principale : on ne voit plus les nouveaux échecs."
---

## Définition

Un test **échoue** quand une de ses assertions est fausse : JUnit lève une `AssertionFailedError` et affiche l'attendu et l'obtenu. À distinguer d'une **erreur** : une exception inattendue (par exemple une `NullPointerException`) qui interrompt le test avant ses vérifications.

## Analogie

Un détecteur de fumée qui sonne : il ne dit pas où est le feu, mais il signale qu'il faut aller voir.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class Texte {
    static String initiales(String prenom, String nom) {
        return prenom.substring(0, 1) + nom.substring(0, 1);
    }
}

class TexteTest {
    @Test
    void echecSiLeResultatEstFaux() {
        // Si initiales renvoyait "AL", ce test échouerait :
        // expected: <AT> but was: <AL>
        assertEquals("AT", Texte.initiales("Ada", "Turing"));
    }
}
```

## Pièges courants

- Ignorer un test qui échoue (ou le désactiver) au lieu de comprendre pourquoi.
- Confondre échec (assertion fausse) et erreur (exception inattendue) dans le diagnostic.
- Laisser des tests rouges dans la branche principale : on ne voit plus les nouveaux échecs.

## À retenir

- Échec = assertion fausse ; erreur = exception imprévue.
- Lire le message : il donne l'attendu et l'obtenu.
- Un échec est une information, pas un problème à cacher.
