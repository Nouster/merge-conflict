---
mot: EXCEPTION
titre: Exception
niveau: 2
voir_aussi: [TRY, CATCH, THROW, CHECKED]
docs:
  - titre: The Java Tutorials – Exceptions
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/index.html
defis:
  - affirmation: "Une exception est une erreur que le compilateur détecte avant l'exécution."
    reponse: faux
    explication: "C'est un événement qui se produit pendant l'exécution et interrompt le déroulement normal."
    phrase: "Attraper `Exception` partout : on masque des erreurs qu'on ne sait pas traiter."
  - affirmation: "Une exception non gérée arrête le programme et affiche une trace."
    reponse: vrai
    explication: "Elle remonte les appels jusqu'à `main`, puis la JVM s'arrête."
    phrase: "Un objet lancé à l'exécution, qui remonte les appels."
---

## Définition

Une **exception** est un **objet** qui représente une situation anormale à l'exécution (fichier absent, division par zéro…). Quand elle est **lancée**, le flux normal est **interrompu** et la JVM cherche un bloc qui la **traite**.

## Analogie

Une alarme incendie : le travail normal s'arrête, et quelqu'un doit prendre en charge la situation.

## En Java

```java
class Demo {
    int diviser(int a, int b) {
        return a / b;              // b == 0 : lance ArithmeticException
    }

    void exemple() {
        try {
            diviser(4, 0);
        } catch (ArithmeticException e) {
            System.out.println("Division impossible");
        }
    }
}
```

## Pièges courants

- Attraper `Exception` partout : on masque des erreurs qu'on ne sait pas traiter.
- Avaler l'exception (bloc `catch` vide) : le problème disparaît de l'écran, pas du programme.

## À retenir

- Un objet lancé à l'exécution, qui remonte les appels.
- Si personne ne l'attrape, le programme s'arrête.
