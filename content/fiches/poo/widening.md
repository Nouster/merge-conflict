---
mot: WIDENING
titre: "Conversion élargissante"
niveau: 2
voir_aussi: [CAST, PRIMITIVE]
docs:
  - titre: "The Java Tutorials – Primitive Data Types"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "Un `int` peut être affecté à un `long` sans cast."
    reponse: vrai
    explication: "Java l'autorise."
    phrase: "Automatique."
  - affirmation: "Toute conversion élargissante est exacte."
    reponse: faux
    explication: "`long` vers `float` peut arrondir."
    phrase: "Croire que `long` vers `float` ne perd rien."
---

## Définition

L'élargissement convertit **vers un type plus grand**, automatiquement.

## Analogie

Verser un petit verre dans un grand.

## En Java

```java
class Exemple {
  void exemple() {
    int i = 5;
    long l = i;      // élargissement
    double d = l;
  }
}
```

## Pièges courants

- Croire que `long` vers `float` ne perd rien.
- Attendre l'inverse sans cast.

## À retenir

- Automatique.
- L'inverse demande un cast.
