---
mot: SINGLETON
titre: Singleton
niveau: 1
voir_aussi: [FABRIQUE, CREATION, INJECTION]
docs:
  - titre: Refactoring.Guru – Singleton
    url: https://refactoring.guru/fr/design-patterns/singleton
defis:
  - affirmation: "L'état d'un singleton peut survivre d'un test à l'autre."
    reponse: vrai
    explication: "Les tests deviennent dépendants entre eux."
    phrase: "Rendre les tests dépendants les uns des autres, car l'état du singleton survit d'un test à l'autre."
  - affirmation: "Une `enum` ne peut pas servir de singleton."
    reponse: faux
    explication: "Une `enum` à une valeur est une forme recommandée."
    phrase: "Constructeur privé + accès statique, ou `enum` à une valeur."
---

## Définition

Le **Singleton** garantit qu'une classe n'a **qu'une seule instance** et fournit un point d'accès global à celle-ci. Le constructeur est privé, et une méthode statique renvoie toujours le même objet. En Java, la forme la plus sûre est une `enum` à une seule valeur.

## Analogie

Le président d'une république : il n'y en a qu'un à la fois, et tout le monde sait où le trouver.

## En Java

```java
enum Configuration {
    INSTANCE;   // une seule instance, créée par la JVM, sûre en multithread

    private final java.util.Properties valeurs = new java.util.Properties();

    String get(String cle) {
        return valeurs.getProperty(cle, "");
    }
}

class Compteur {
    private static final Compteur INSTANCE = new Compteur();
    private int valeur;

    private Compteur() { }                 // personne d'autre ne peut faire new

    static Compteur instance() {
        return INSTANCE;
    }

    int suivant() {
        return ++valeur;
    }
}

// Compteur.instance().suivant();  Configuration.INSTANCE.get("url");
```

## Pièges courants

- L'utiliser comme une variable globale déguisée : les dépendances deviennent invisibles.
- Rendre les tests dépendants les uns des autres, car l'état du singleton survit d'un test à l'autre.
- Écrire une initialisation paresseuse non synchronisée : deux threads peuvent créer deux instances.

## À retenir

- Constructeur privé + accès statique, ou `enum` à une valeur.
- À réserver aux objets vraiment uniques et sans état modifiable.
- Souvent mieux : une seule instance créée au démarrage et injectée.
