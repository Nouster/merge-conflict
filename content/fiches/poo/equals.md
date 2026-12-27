---
mot: EQUALS
titre: equals
niveau: 1
voir_aussi: [HASHCODE, TOSTRING, OBJECT]
docs:
  - titre: Javadoc – Object.equals
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals(java.lang.Object)
defis:
  - affirmation: "Redéfinir `equals` sans `hashCode` empêche les `HashMap` de retrouver les objets."
    reponse: vrai
    explication: "Les deux se redéfinissent toujours ensemble."
    phrase: "Redéfinir `equals` sans `hashCode` : les `HashMap` et `HashSet` ne retrouvent plus les objets."
  - affirmation: "Pour comparer deux `String`, `==` est fiable."
    reponse: faux
    explication: "Il compare les références ; il faut `equals`."
    phrase: "Comparer des `String` avec `==` : ça marche parfois par hasard, puis échoue."
---

## Définition

**`equals`** compare le **contenu** de deux objets ; `==` compare leurs **adresses**, c'est-à-dire s'il s'agit du même objet. On redéfinit `equals` pour dire quand deux objets valent la même chose.

## Analogie

Deux billets de 10 € : ils ont la même valeur (equals), mais ce ne sont pas le même billet (==).

## En Java

```java
import java.util.Objects;

class Point {
    final int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }

    @Override
    public boolean equals(Object o) {
        return o instanceof Point p && p.x == x && p.y == y;
    }

    @Override
    public int hashCode() { return Objects.hash(x, y); } // toujours avec equals
}

class Demo {
    public static void main(String[] args) {
        Point a = new Point(1, 2), b = new Point(1, 2);
        System.out.println(a == b);       // false : deux objets
        System.out.println(a.equals(b));  // true : même contenu
    }
}
```

## Pièges courants

- Comparer des `String` avec `==` : ça marche parfois par hasard, puis échoue.
- Redéfinir `equals` sans `hashCode` : les `HashMap` et `HashSet` ne retrouvent plus les objets.

## À retenir

- `equals` : même contenu ; `==` : même objet.
- Toujours redéfini avec `hashCode`.
