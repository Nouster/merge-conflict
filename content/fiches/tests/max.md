---
mot: MAX
titre: "Math.max et MAX"
niveau: 2
voir_aussi: [MINIMUM, LIMIT, AVG]
docs:
  - titre: "Javadoc – Math"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html
defis:
  - affirmation: "Les valeurs extrêmes d'un type méritent un test."
    reponse: vrai
    explication: "Les débordements s'y produisent."
    phrase: "Tester aussi aux extrêmes du type."
  - affirmation: "En Java, dépasser la plus grande valeur d'un `int` lève une exception."
    reponse: faux
    explication: "La valeur reboucle en silence."
    phrase: "Croire qu'un dépassement d'`int` lève une exception."
---

## Définition

**Max** rend **la plus grande des valeurs** : `Math.max` entre deux nombres en Java, `MAX()` sur une colonne en SQL. En test, les valeurs extrêmes d'un type sont des cas à essayer.

## Analogie

La toise au plus grand de la classe : une seule valeur ressort.

## En Java

```java
class Extremes {
    public static void main(String[] args) {
        System.out.println(Math.max(3, 7));        // 7
        System.out.println(Integer.MAX_VALUE + 1); // déborde et devient négatif
    }
}
```

## Pièges courants

- Croire qu'un dépassement d'`int` lève une exception.
- Oublier que `MAX()` en SQL rend `NULL` sur une table vide.

## À retenir

- `max` : la plus grande valeur.
- Tester aussi aux extrêmes du type.
