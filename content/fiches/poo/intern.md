---
mot: INTERN
titre: intern()
niveau: 3
voir_aussi: [STRING, IDENTITY, EQUALS, IMMUTABLE]
docs:
  - titre: Oracle – String.intern
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html#intern()
defis:
  - affirmation: "`\"a\" == \"a\"` est faux, car ce sont deux objets."
    reponse: faux
    explication: "Les littéraux identiques partagent le même objet du pool de chaînes."
    phrase: "Utiliser `intern()` pour comparer : `equals` est plus clair et suffisant."
  - affirmation: "`new String(\"a\").intern() == \"a\"` est vrai."
    reponse: vrai
    explication: "`intern()` renvoie l'exemplaire du pool."
    phrase: "On compare avec `equals`, pas `==`."
---

## Définition

**`intern()`** est une méthode de `String` qui renvoie **l'exemplaire unique** de la chaîne dans le **pool de chaînes**. Deux chaînes de même contenu passées par `intern()` sont alors **la même référence**.

## Analogie

Un registre de noms : on remplace chaque fiche par celle déjà classée.

## En Java

```java
class Demo {
    void exemple() {
        String a = "salut";
        String b = new String("salut");
        System.out.println(a == b);                  // false
        System.out.println(a == b.intern());         // true
    }
}
```

## Pièges courants

- Utiliser `intern()` pour comparer : `equals` est plus clair et suffisant.
- L'appeler massivement : le pool peut grossir.

## À retenir

- Pool de chaînes : un seul exemplaire par texte.
- On compare avec `equals`, pas `==`.
