---
mot: SOFT
titre: "Référence souple"
niveau: 3
voir_aussi: [LEAK, GARBAGE]
docs:
  - titre: "The Java Tutorials – About the Java Technology"
    url: https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html
defis:
  - affirmation: "Une référence souple survit à un GC quand la mémoire suffit."
    reponse: vrai
    explication: "C'est sa différence avec la faible."
    phrase: "Utile pour un cache."
  - affirmation: "Une référence souple empêche toute libération."
    reponse: faux
    explication: "Le GC peut la vider."
    phrase: "Supposer que l'objet est toujours là : `get` peut rendre `null`."
---

## Définition

Une `SoftReference` **laisse le GC libérer l'objet si la mémoire manque**.

## Analogie

Un papier gardé tant que le tiroir n'est pas plein.

## En Java

```java
class Exemple {
  void exemple() {
    var r = new java.lang.ref.SoftReference<>(new byte[10]);
    byte[] v = r.get();
  }
}
```

## Pièges courants

- Supposer que l'objet est toujours là : `get` peut rendre `null`.
- Confondre avec `WeakReference`.

## À retenir

- Utile pour un cache.
- `get` peut rendre `null`.
