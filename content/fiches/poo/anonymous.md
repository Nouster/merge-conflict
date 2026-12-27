---
mot: ANONYMOUS
titre: Classe anonyme
niveau: 2
voir_aussi: [INNER, INTERFACE, LAMBDA, CLASS]
docs:
  - titre: The Java Tutorials – Classes anonymes
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/anonymousclasses.html
defis:
  - affirmation: "Une classe anonyme peut avoir plusieurs constructeurs."
    reponse: faux
    explication: "Elle n'a pas de nom, donc pas de constructeur déclaré."
    phrase: "Écrire de longues classes anonymes : le code devient illisible, nommer la classe."
  - affirmation: "Une classe anonyme peut implémenter une interface en une seule expression."
    reponse: vrai
    explication: "On écrit `new Interface() { ... }` avec le corps de la classe."
    phrase: "Sans nom, pour un seul usage."
---

## Définition

Une **classe anonyme** est une classe **sans nom**, déclarée et instanciée **en même temps**, pour **un seul usage** : `new Interface() { ... }`. Depuis Java 8, une **lambda** la remplace quand l'interface n'a qu'une méthode.

## Analogie

Un remplaçant engagé pour une seule soirée : pas besoin de lui donner un poste permanent.

## En Java

```java
interface Salutation {
    String dire();
}

class Demo {
    void exemple() {
        Salutation s = new Salutation() {
            @Override
            public String dire() { return "Bonjour"; }
        };
        Salutation l = () -> "Bonjour";      // équivalent avec une lambda
        System.out.println(s.dire() + l.dire());
    }
}
```

## Pièges courants

- Écrire de longues classes anonymes : le code devient illisible, nommer la classe.
- Utiliser `this` dedans en croyant désigner la classe englobante.

## À retenir

- Sans nom, pour un seul usage.
- Une lambda la remplace pour une interface à une méthode.
