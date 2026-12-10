---
mot: NOMMAGE
titre: Nommer un test
niveau: 1
voir_aussi: [CAS, DISPLAYNAME, RAPPORT]
docs:
  - titre: Martin Fowler – Unit Test
    url: https://martinfowler.com/bliki/UnitTest.html
defis:
  - affirmation: "`test1()` est un bon nom, puisque la méthode est déjà dans une classe de test."
    reponse: faux
    explication: "Le nom doit dire la situation et le résultat."
    phrase: "Le nom d'un test dit la situation et le résultat attendu."
  - affirmation: "Le nom d'un test se lit dans le rapport quand il échoue."
    reponse: vrai
    explication: "Il doit suffire à comprendre le problème."
    phrase: "Le nom d'un test se lit dans le rapport quand il échoue."
---

## Définition

Le **nom d'un test** dit **la situation** testée et **le résultat espéré** : `panierVideCouteZero()`. Quand le test échoue, ce nom est la première chose qu'on lit.

## Analogie

L'étiquette d'un bocal : on sait ce qu'il contient sans l'ouvrir.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class CompteTest {
    @Test
    void retraitSuperieurAuSoldeEstRefuse() {   // situation + résultat
        Compte c = new Compte(50);
        assertEquals(false, c.retirer(80));
    }
}
record Compte(int solde) { boolean retirer(int m) { return m <= solde; } }
```

## Pièges courants

- Nommer d'après la méthode testée (`testRetirer`) au lieu du comportement vérifié.
- Garder un nom qui ne correspond plus à ce que le test vérifie.

## À retenir

- Le nom d'un test dit la situation et le résultat attendu.
- Le nom d'un test se lit dans le rapport quand il échoue.
