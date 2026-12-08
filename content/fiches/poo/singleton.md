---
mot: SINGLETON
titre: Singleton
niveau: 3
voir_aussi: [STATIQUE, FABRIQUE, COUPLAGE]
docs:
  - titre: Wikipédia – Singleton (patron de conception)
    url: https://fr.wikipedia.org/wiki/Singleton_(patron_de_conception)
  - titre: The Java Tutorials – Enum Types
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/enum.html
defis:
  - affirmation: "La version paresseuse `if (instance == null) instance = new ...` n'est pas sûre avec plusieurs threads."
    reponse: vrai
    explication: "Deux threads peuvent créer deux instances."
    phrase: "La version paresseuse (`if (instance == null) instance = new ...`) n'est pas sûre avec plusieurs threads."
  - affirmation: "Un singleton rend les tests plus faciles."
    reponse: faux
    explication: "Il cache une variable globale, impossible à remplacer."
    phrase: "C'est une **variable globale déguisée** : les dépendances sont cachées et les tests deviennent difficiles (impossible de remplacer l'instance)."
---

## Définition

Le singleton est un patron de conception qui garantit qu'une classe **n'a qu'une seule instance** et offre un point d'accès global à cette instance. Le constructeur est `private`, et la classe fournit elle-même l'unique objet.

## Analogie

Le président d'une association : il n'y en a qu'un à la fois, et tout le monde sait comment le joindre.

## En Java

```java
class Configuration {
    private static final Configuration INSTANCE = new Configuration();

    private Configuration() { }          // personne d'autre ne peut faire new

    static Configuration getInstance() {
        return INSTANCE;
    }

    String get(String cle) {
        return System.getProperty(cle, "");
    }
}

// Version recommandée par Effective Java : une enum à un seul élément
enum Horloge {
    INSTANCE;

    long maintenant() {
        return System.currentTimeMillis();
    }
}
```

## Pièges courants

- C'est une **variable globale déguisée** : les dépendances sont cachées et les tests deviennent difficiles (impossible de remplacer l'instance).
- La version paresseuse (`if (instance == null) instance = new ...`) n'est pas sûre avec plusieurs threads.
- Souvent, l'injection de dépendances fait mieux : on crée un seul objet au démarrage et on le transmet.

## À retenir

- Constructeur `private` + instance `static`.
- En Java, l'`enum` à un élément est la forme la plus simple et la plus sûre.
- À utiliser rarement : préférer l'injection.
