---
mot: "SUPERCLASSE"
titre: "Superclasse"
niveau: 1
voir_aussi: ["SOUSCLASSE", "HERITAGE", "OBJECT"]
docs:
  - titre: The Java Tutorials – Héritage
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Une classe peut avoir plusieurs superclasses directes."
    reponse: faux
    explication: "Java n'autorise qu'une seule classe mère par classe."
    phrase: "Croire qu'une classe peut avoir deux superclasses : en Java, une seule, mais plusieurs interfaces."
  - affirmation: "La superclasse est celle qui suit `extends`."
    reponse: vrai
    explication: "Dans `class Chien extends Animal`, c'est `Animal`."
    phrase: "La classe mère, après `extends`."
---

## Définition

La **superclasse** est la **classe mère** : celle dont une autre classe hérite. Elle regroupe ce que ses classes filles ont en commun.

## Analogie

Le tronc d'un arbre généalogique : toutes les branches en tiennent leurs traits communs.

## En Java

```java
class Animal {
    void manger() { }
}

class Chien extends Animal {   // Animal : superclasse
    void aboyer() { }
}
```

## Pièges courants

- Croire qu'une classe peut avoir deux superclasses : en Java, une seule, mais plusieurs interfaces.
- Mettre dans la superclasse ce qui n'est vrai que pour une fille : elle doit regrouper ce qui est commun.

## À retenir

- La classe mère, après `extends`.
- Une seule par classe.
