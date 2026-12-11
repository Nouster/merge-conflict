---
mot: UPCAST
titre: Upcast
niveau: 2
voir_aussi: [DOWNCAST, CAST, POLYMORPHISME, SOUSCLASSE]
docs:
  - titre: The Java Tutorials – Polymorphisme
    url: https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html
defis:
  - affirmation: "Un upcast demande toujours un cast explicite avec des parenthèses."
    reponse: faux
    explication: "Il est implicite et sûr : un `Chat` est toujours un `Animal`."
    phrase: "Croire que l'objet « devient » un `Animal` : il reste un `Chat`, seule la vue change."
  - affirmation: "Après un upcast, on ne voit plus que les méthodes du type le plus général."
    reponse: vrai
    explication: "Mais l'exécution appelle toujours la version du vrai type."
    phrase: "On perd l'accès aux méthodes propres au sous-type, pas le comportement."
---

## Définition

Un **upcast** consiste à **voir un objet comme son type parent** (`Animal a = new Chat();`). Il est toujours sûr, donc **implicite** : aucune syntaxe particulière n'est nécessaire.

## Analogie

Présenter un chat comme « un animal » : c'est vrai, on perd seulement le détail de ce qu'il sait faire.

## En Java

```java
class Animal {
    String crier() { return "..."; }
}
class Chat extends Animal {
    @Override String crier() { return "Miaou"; }
    void ronronner() { }
}

class Demo {
    void exemple() {
        Animal a = new Chat();      // upcast implicite
        a.crier();                  // "Miaou" : la version du Chat est appelée
        // a.ronronner();           // refusé : Animal ne connaît pas cette méthode
    }
}
```

## Pièges courants

- Croire que l'objet « devient » un `Animal` : il reste un `Chat`, seule la vue change.
- Chercher à appeler une méthode du sous-type après l'upcast : il faut un downcast.

## À retenir

- Implicite et sans risque.
- On perd l'accès aux méthodes propres au sous-type, pas le comportement.
