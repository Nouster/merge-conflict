---
mot: ERASE
titre: Effacement de type
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Effacement de type
  url: https://docs.oracle.com/javase/tutorial/java/generics/erasure.html
defis:
- affirmation: Deux ArrayList de types paramètres différents partagent la même classe à l'exécution.
  reponse: vrai
  explication: Les génériques protègent surtout à la compilation.
  phrase: Les génériques protègent surtout à la compilation.
- affirmation: On peut tester avec instanceof qu'un Object est précisément une List<String>.
  reponse: faux
  explication: Seul List<?> est vérifiable.
  phrase: 'Tester instanceof List<String> sur un Object : seul List<?> est vérifiable.'
---

## Définition

Le compilateur Java **retire les paramètres génériques après les avoir vérifiés**. Ce choix a préservé la compatibilité avec l'ancien bytecode.

## Analogie

Les étiquettes de tri d'un déménagement : contrôlées au chargement, puis retirées des cartons.

## En Java

```java
import java.util.*;
class Demo {
    boolean memeClasse() {
        var a = new ArrayList<String>();
        var b = new ArrayList<Integer>();
        return a.getClass() == b.getClass(); // true : types effacés
    }
}
```

## Pièges courants

- Tester instanceof List<String> sur un Object : seul List<?> est vérifiable.
- Créer un tableau avec new T[10] : passer par une liste ou une fabrique.

## À retenir

- Les génériques protègent surtout à la compilation.
- À l'exécution, les deux listes ont la même classe.
