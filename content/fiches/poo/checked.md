---
mot: CHECKED
titre: Exception vérifiée
niveau: 2
voir_aussi: [EXCEPTION, THROWS, RUNTIME, CATCH]
docs:
  - titre: The Java Tutorials – La règle « catch or specify »
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/catchOrDeclare.html
defis:
  - affirmation: "Toutes les exceptions doivent être déclarées avec `throws`."
    reponse: faux
    explication: "Seules les exceptions vérifiées l'exigent : `RuntimeException` et ses filles en sont dispensées."
    phrase: "Les attraper puis ne rien faire : l'obligation du compilateur est respectée, mais pas son but."
  - affirmation: "`IOException` est une exception vérifiée."
    reponse: vrai
    explication: "Le compilateur impose de la traiter ou de la déclarer."
    phrase: "Elles descendent de `Exception`, sans passer par `RuntimeException`."
---

## Définition

Une exception **vérifiée** (*checked*) est une exception que le **compilateur oblige à traiter** : soit avec `try/catch`, soit avec `throws`. Elle représente un problème **prévisible** hors du contrôle du code (fichier, réseau).

## Analogie

Un contrôle technique obligatoire : on ne peut pas passer à la suite sans l'avoir fait.

## En Java

```java
import java.io.IOException;

class Demo {
    void a() throws IOException {
        throw new IOException("réseau coupé");
    }

    void b() {
        try {
            a();                         // obligatoire : try/catch ou throws
        } catch (IOException e) {
            System.out.println("Échec");
        }
    }
}
```

## Pièges courants

- Les attraper puis ne rien faire : l'obligation du compilateur est respectée, mais pas son but.
- Les confondre avec `RuntimeException`, qui n'impose rien.

## À retenir

- Contrôlées par le compilateur.
- Elles descendent de `Exception`, sans passer par `RuntimeException`.
