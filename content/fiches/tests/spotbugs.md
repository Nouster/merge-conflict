---
mot: SPOTBUGS
titre: SpotBugs
niveau: 3
voir_aussi: [ANALYSE, PMD, BUG]
docs:
  - titre: SpotBugs – Documentation
    url: https://spotbugs.readthedocs.io/en/latest/
defis:
  - affirmation: "SpotBugs analyse le code source `.java`."
    reponse: faux
    explication: "Il analyse le bytecode compilé (`.class`)."
    phrase: "SpotBugs analyse le bytecode compilé."
  - affirmation: "SpotBugs repère un `equals` redéfini sans `hashCode`."
    reponse: vrai
    explication: "Une erreur classique."
    phrase: "SpotBugs repère un `equals` redéfini sans `hashCode`."
---

## Définition

**SpotBugs** (successeur de FindBugs) cherche des **bugs probables** dans le **bytecode** Java : `null` possible, `equals` sans `hashCode`, ressource jamais fermée, comparaison de chaînes avec `==`.

## Analogie

Un détecteur de fumée : il ne voit pas l'incendie, il repère les signes qui le précèdent.

## En Java

```java
class Point {
    final int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }

    @Override
    public boolean equals(Object o) {   // SpotBugs : equals() redéfini sans hashCode()
        return o instanceof Point p && p.x == x && p.y == y;
    }
}
```

## Pièges courants

- Ignorer ses alertes « parce que le code marche ».
- Croire qu'il lit le code source : il analyse le bytecode compilé.

## À retenir

- SpotBugs analyse le bytecode compilé.
- SpotBugs repère un `equals` redéfini sans `hashCode`.
