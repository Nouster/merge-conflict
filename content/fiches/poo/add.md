---
mot: ADD
titre: "Méthode add"
niveau: 1
voir_aussi: [LIST, REMOVE, SIZE]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "Une liste accepte d'ajouter un doublon."
    reponse: vrai
    explication: "Elle garde l'ordre et les répétitions."
    phrase: "Fin de liste par défaut."
  - affirmation: "`List.of(\"a\").add(\"b\")` fonctionne."
    reponse: faux
    explication: "La liste est non modifiable."
    phrase: "Appeler `add` sur une liste créée par `List.of`."
---

## Définition

`add` **ajoute un élément** à une collection. Sur une liste, il va à la fin.

## Analogie

Ajouter une ligne en bas d'une liste.

## En Java

```java
class Exemple {
  void exemple() {
    var noms = new java.util.ArrayList<String>();
    noms.add("Ada");
    noms.add(0, "Alan"); // en tête
  }
}
```

## Pièges courants

- Appeler `add` sur une liste créée par `List.of`.
- Ignorer le `false` renvoyé par un `Set` pour un doublon.

## À retenir

- Fin de liste par défaut.
- La collection grandit seule.
