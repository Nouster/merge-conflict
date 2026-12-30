---
mot: ENTRY
titre: "Entrée de Map"
niveau: 2
voir_aussi: [MAP, HASHMAP]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "`entrySet` fournit des paires clé-valeur."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "`entrySet` donne les paires."
  - affirmation: "Une entrée contient plusieurs clés."
    reponse: faux
    explication: "Elle en a exactement une."
    phrase: "Parcourir les clés puis appeler `get` à chaque tour."
---

## Définition

Une entrée est **une paire clé-valeur** d'une table.

## Analogie

Une ligne d'annuaire : un nom et son numéro.

## En Java

```java
class Exemple {
  void exemple() {
    var m = java.util.Map.of("a", 1);
    for (var e : m.entrySet()) System.out.println(e.getKey() + e.getValue());
  }
}
```

## Pièges courants

- Parcourir les clés puis appeler `get` à chaque tour.
- Modifier la table pendant le parcours.

## À retenir

- `entrySet` donne les paires.
- Clé et valeur ensemble.
