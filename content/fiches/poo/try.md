---
mot: TRY
titre: try
niveau: 2
voir_aussi: [CATCH, FINALLY, EXCEPTION, THROW]
docs:
  - titre: The Java Tutorials – Le bloc try
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/try.html
defis:
  - affirmation: "Un bloc `try` seul, sans `catch` ni `finally`, est valide."
    reponse: faux
    explication: "Il doit être suivi d'au moins un `catch` ou un `finally` (ou être un `try` avec ressources)."
    phrase: "Mettre trop de code dans le `try` : on ne sait plus quelle ligne a échoué."
  - affirmation: "Si une exception est lancée dans un `try`, le reste du bloc est ignoré."
    reponse: vrai
    explication: "L'exécution saute directement au `catch` correspondant."
    phrase: "Il contient seulement le code à risque."
---

## Définition

Le bloc **`try`** entoure le code **susceptible de lancer une exception**. Si tout se passe bien, il va jusqu'au bout ; sinon, l'exécution saute au **`catch`** qui correspond.

## Analogie

Un cascadeur : il tente le saut, et l'équipe de secours est prête si ça tourne mal.

## En Java

```java
class Demo {
    void exemple(String texte) {
        try {
            int n = Integer.parseInt(texte);    // peut lancer NumberFormatException
            System.out.println(n * 2);
        } catch (NumberFormatException e) {
            System.out.println("Pas un nombre");
        }
    }
}
```

## Pièges courants

- Mettre trop de code dans le `try` : on ne sait plus quelle ligne a échoué.
- Oublier que les variables déclarées dans le `try` ne sont pas visibles dans le `catch`.

## À retenir

- Il contient seulement le code à risque.
- Il se complète avec `catch` ou `finally`.
