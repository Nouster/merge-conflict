---
mot: IDENTITE
titre: Identité
niveau: 3
voir_aussi: [EQUALS, VALEUR, ALIAS, HASHCODE]
docs:
  - titre: The Java Tutorials – Égalité et identité
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html
defis:
  - affirmation: "`new String(\"a\") == new String(\"a\")` est vrai."
    reponse: faux
    explication: "Les deux sont des objets distincts : `==` compare les références."
    phrase: "Comparer des chaînes avec `==` : le résultat dépend du pool de chaînes."
  - affirmation: "`equals` peut dire que deux objets distincts sont égaux."
    reponse: vrai
    explication: "Il compare le contenu, pas l'adresse."
    phrase: "Deux objets égaux ne sont pas forcément identiques."
---

## Définition

L'**identité** d'un objet est le fait d'être **cet objet-là**, à cet endroit de la mémoire. `==` compare l'identité ; `equals` compare l'**égalité de contenu**. Deux objets peuvent être égaux sans être identiques.

## Analogie

Deux billets de 10 € : de même valeur, mais pas le même billet.

## En Java

```java
class Demo {
    void exemple() {
        String a = new String("salut");
        String b = new String("salut");
        System.out.println(a == b);        // false : deux objets
        System.out.println(a.equals(b));   // true : même contenu
    }
}
```

## Pièges courants

- Comparer des chaînes avec `==` : le résultat dépend du pool de chaînes.
- Oublier que `equals` d'`Object` se contente de `==`.

## À retenir

- `==` : même objet. `equals` : même contenu.
- Deux objets égaux ne sont pas forcément identiques.
