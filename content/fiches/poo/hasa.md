---
mot: HASA
titre: "Relation « a un »"
niveau: 2
voir_aussi: [ISA, PART]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "La composition exprime « a un »."
    reponse: vrai
    explication: "Un champ la représente."
    phrase: "« a un » : un champ."
  - affirmation: "« a un » se code avec `extends`."
    reponse: faux
    explication: "`extends` exprime « est un »."
    phrase: "La remplacer par un héritage pour gagner du code."
---

## Définition

La relation « a un » désigne **un objet qui en contient ou utilise un autre**.

## Analogie

Une maison a une porte, elle n'est pas une porte.

## En Java

```java
class Porte { }
class Maison { private Porte porte = new Porte(); }
```

## Pièges courants

- La remplacer par un héritage pour gagner du code.
- Confondre posséder et utiliser ponctuellement.

## À retenir

- « a un » : un champ.
- Elle donne de la souplesse.
