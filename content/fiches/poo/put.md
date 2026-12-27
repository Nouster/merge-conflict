---
mot: PUT
titre: "Méthode put"
niveau: 2
voir_aussi: [MAP, GET]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "Une clé n'apparaît qu'une fois dans une `Map`."
    reponse: vrai
    explication: "Le second appel remplace."
    phrase: "Une clé, une valeur."
  - affirmation: "`put` refuse une clé existante."
    reponse: faux
    explication: "Il remplace la valeur."
    phrase: "Croire qu'un second `put` ajoute une deuxième entrée."
---

## Définition

`put` **associe une valeur à une clé** dans une table.

## Analogie

Ranger un objet dans un casier numéroté.

## En Java

```java
class Exemple {
  void exemple() {
    var ages = new java.util.HashMap<String, Integer>();
    ages.put("Ada", 36);
    ages.put("Ada", 37); // remplace
  }
}
```

## Pièges courants

- Croire qu'un second `put` ajoute une deuxième entrée.
- Oublier que l'ancienne valeur est renvoyée.

## À retenir

- Une clé, une valeur.
- `putIfAbsent` n'écrase pas.
