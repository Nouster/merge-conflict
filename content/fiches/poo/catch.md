---
mot: CATCH
titre: catch
niveau: 2
voir_aussi: [TRY, EXCEPTION, FINALLY, THROW]
docs:
  - titre: The Java Tutorials – Les blocs catch
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/catch.html
defis:
  - affirmation: "Le premier `catch` qui existe est toujours exécuté."
    reponse: faux
    explication: "Seul le premier `catch` dont le type correspond à l'exception est exécuté."
    phrase: "Attraper `Exception` en premier : les `catch` suivants deviennent inaccessibles."
  - affirmation: "Il faut placer les `catch` les plus précis avant les plus généraux."
    reponse: vrai
    explication: "Sinon le compilateur refuse : le cas précis ne serait jamais atteint."
    phrase: "Du plus précis au plus général."
---

## Définition

Le bloc **`catch`** **intercepte** une exception d'un type donné et contient le code qui la **traite**. On peut en enchaîner plusieurs, du plus précis au plus général.

## Analogie

Un gardien de but : il arrête le tir, mais chacun son côté.

## En Java

```java
import java.io.FileReader;
import java.io.IOException;

class Demo {
    void exemple() {
        try (FileReader r = new FileReader("donnees.txt")) {
            r.read();
        } catch (java.io.FileNotFoundException e) {   // le plus précis d'abord
            System.out.println("Fichier absent");
        } catch (IOException e) {                     // puis le plus général
            System.out.println("Erreur de lecture");
        }
    }
}
```

## Pièges courants

- Attraper `Exception` en premier : les `catch` suivants deviennent inaccessibles.
- Laisser le bloc vide : l'erreur est cachée et le bug devient invisible.

## À retenir

- Du plus précis au plus général.
- On traite ou on relance, jamais on n'ignore.
