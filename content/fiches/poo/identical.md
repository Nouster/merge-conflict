---
mot: IDENTICAL
titre: "Objets identiques"
niveau: 2
voir_aussi: [EQUALS, IDENTITY]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "Deux objets égaux peuvent ne pas être identiques."
    reponse: vrai
    explication: "Ils peuvent être distincts en mémoire."
    phrase: "`==` teste l'identité."
  - affirmation: "`==` compare toujours le contenu."
    reponse: faux
    explication: "Sur des objets, il compare les références."
    phrase: "Comparer le contenu avec `==`."
---

## Définition

Deux références sont identiques quand elles **désignent le même objet**, ce que teste `==`.

## Analogie

La même voiture, et non deux voitures du même modèle.

## En Java

```java
class Exemple {
  void exemple() {
    String a = new String("x");
    String b = new String("x");
    boolean memes = a == b; // false
  }
}
```

## Pièges courants

- Comparer le contenu avec `==`.
- Croire que des objets égaux sont identiques.

## À retenir

- `==` teste l'identité.
- `equals` teste l'égalité.
