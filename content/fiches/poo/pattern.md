---
mot: PATTERN
titre: "Filtrage par motif"
niveau: 3
voir_aussi: [SWITCH]
docs:
  - titre: "The Java Tutorials – The switch Statement"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html
defis:
  - affirmation: "`instanceof String s` évite un cast explicite."
    reponse: vrai
    explication: "Java lie la variable."
    phrase: "Test et liaison ensemble."
  - affirmation: "La variable `s` existe même si le test échoue."
    reponse: faux
    explication: "Elle n'est définie que si c'est vrai."
    phrase: "Utiliser la variable de motif hors de sa portée."
---

## Définition

Le « pattern matching » **teste le type et extrait en même temps**.

## Analogie

Ouvrir le colis et, s'il est fragile, le prendre en main.

## En Java

```java
class Exemple {
  void exemple() {
    Object o = "a";
    if (o instanceof String s && !s.isEmpty()) System.out.println(s);
  }
}
```

## Pièges courants

- Utiliser la variable de motif hors de sa portée.
- Caster après `instanceof` alors que c'est inutile.

## À retenir

- Test et liaison ensemble.
- Marche aussi dans `switch`.
