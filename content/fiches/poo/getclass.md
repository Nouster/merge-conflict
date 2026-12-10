---
mot: GETCLASS
titre: getClass()
niveau: 3
voir_aussi: [EQUALS, INSTANCE, IDENTITE, OBJECT]
docs:
  - titre: Oracle – Object.getClass
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass()
defis:
  - affirmation: "`getClass()` renvoie le type de la variable."
    reponse: faux
    explication: "Il renvoie le type réel de l'objet, connu à l'exécution."
    phrase: "Oublier le test `null` avant d'appeler `getClass()` sur `o`."
  - affirmation: "Dans `equals`, `getClass() != o.getClass()` est plus strict qu'`instanceof`."
    reponse: vrai
    explication: "Une sous-classe n'est plus considérée comme égale."
    phrase: "Strict : une sous-classe n'est pas égale."
---

## Définition

**`getClass()`** est une méthode d'`Object` qui renvoie la **classe réelle** de l'objet à l'exécution. On s'en sert surtout dans **`equals`**, pour vérifier que les deux objets sont **exactement du même type**.

## Analogie

Regarder la plaque d'immatriculation : peu importe comment on appelle le véhicule, elle dit ce qu'il est vraiment.

## En Java

```java
class Point {
    final int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Point p = (Point) o;
        return x == p.x && y == p.y;
    }

    @Override
    public int hashCode() { return 31 * x + y; }
}
```

## Pièges courants

- Oublier le test `null` avant d'appeler `getClass()` sur `o`.
- Mélanger `getClass` et `instanceof` : l'égalité n'est alors plus symétrique.

## À retenir

- Type réel, à l'exécution.
- Strict : une sous-classe n'est pas égale.
