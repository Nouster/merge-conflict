---
mot: FILET
titre: Filet de sécurité
niveau: 1
voir_aussi: [CONFIANCE, REGRESSION, REFACTORING]
docs:
  - titre: Martin Fowler – Refactoring
    url: https://martinfowler.com/books/refactoring.html
defis:
  - affirmation: "On peut réorganiser du code sans tests en toute sécurité si on fait attention."
    reponse: faux
    explication: "Sans tests, rien ne signale une erreur."
    phrase: "Sans tests, rien ne signale une erreur lors d'un changement."
  - affirmation: "Plus les tests couvrent de comportements, plus on peut changer le code avec audace."
    reponse: vrai
    explication: "Le filet est plus serré."
    phrase: "Plus le filet est serré, plus on peut changer le code avec audace."
---

## Définition

Les tests sont un **filet de sécurité** : quand on modifie ou réorganise le code, ils **rattrapent** les erreurs avant qu'elles arrivent chez l'utilisateur. Sans eux, chaque changement est un saut dans le vide.

## Analogie

Le filet sous un trapéziste : il ose les figures parce qu'il sait qu'on le rattrape.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class NomTest {
    @Test
    void initiales() {   // si on réécrit Nom.initiales(), ce test rattrape l'erreur
        assertEquals("AL", Nom.initiales("Ada Lovelace"));
    }
}
class Nom { static String initiales(String n) { String[] p = n.split(" "); return "" + p[0].charAt(0) + p[1].charAt(0); } }
```

## Pièges courants

- Réorganiser du code non testé : rien ne signale une erreur.
- Croire qu'un seul test suffit à protéger tout un module.

## À retenir

- Sans tests, rien ne signale une erreur lors d'un changement.
- Plus le filet est serré, plus on peut changer le code avec audace.
