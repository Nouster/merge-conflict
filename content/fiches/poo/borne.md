---
mot: BORNE
titre: Type borné
niveau: 3
voir_aussi: [WILDCARD, GENERIQUE, COMPARABLE, ERASURE]
docs:
  - titre: The Java Tutorials – Paramètres de type bornés
    url: https://docs.oracle.com/javase/tutorial/java/generics/bounded.html
defis:
  - affirmation: "Dans `<T extends Number>`, `extends` signifie que `T` doit hériter, jamais implémenter."
    reponse: faux
    explication: "Il vaut aussi pour les interfaces : `<T extends Comparable<T>>`."
    phrase: "Oublier la borne : `T` n'est qu'un `Object`, et `compareTo` est introuvable."
  - affirmation: "Une borne permet d'appeler les méthodes du type limite sur `T`."
    reponse: vrai
    explication: "Avec `T extends Number`, on peut appeler `doubleValue()`."
    phrase: "Une borne limite les types et donne leurs méthodes."
---

## Définition

Une **borne** limite les types qu'on peut passer à un générique : `<T extends Comparable<T>>` n'accepte que les types **comparables**. Elle donne accès aux **méthodes** de la borne.

## Analogie

Une annonce « réservé aux adultes » : seuls ceux qui remplissent la condition entrent, et on sait ce qu'ils peuvent faire.

## En Java

```java
class Outils {
    static <T extends Comparable<T>> T max(T a, T b) {
        return a.compareTo(b) >= 0 ? a : b;   // compareTo est connu grâce à la borne
    }

    void exemple() {
        Outils.max(3, 7);
        Outils.max("a", "b");
        // Outils.max(new Object(), new Object());  // refusé : pas Comparable
    }
}
```

## Pièges courants

- Oublier la borne : `T` n'est qu'un `Object`, et `compareTo` est introuvable.
- Plusieurs bornes s'écrivent avec `&` : la classe d'abord, puis les interfaces.

## À retenir

- Une borne limite les types et donne leurs méthodes.
- `extends` vaut aussi pour les interfaces.
