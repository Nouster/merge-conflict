---
mot: DYNAMIQUE
titre: Liaison dynamique
niveau: 2
voir_aussi: [POLYMORPHISME, REDEFINITION, UPCAST, SURCHARGE]
docs:
  - titre: The Java Tutorials – Polymorphisme
    url: https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html
defis:
  - affirmation: "La version appelée dépend du type de la variable."
    reponse: faux
    explication: "Elle dépend du type réel de l'objet, choisi à l'exécution."
    phrase: "Croire que les méthodes `static` ou `private` suivent cette règle : elles sont liées à la compilation."
  - affirmation: "La surcharge est résolue à la compilation, pas à l'exécution."
    reponse: vrai
    explication: "C'est la redéfinition qui utilise la liaison dynamique."
    phrase: "Ne concerne pas `static`, `private` ni `final`."
---

## Définition

La **liaison dynamique** (ou **tardive**) est le mécanisme par lequel Java choisit, **à l'exécution**, la **version de la méthode** selon le **type réel de l'objet**. C'est ce qui rend le polymorphisme possible.

## Analogie

Appeler « le livreur » sans savoir si c'est un vélo ou un camion : c'est le véhicule réel qui répond.

## En Java

```java
class Animal {
    String crier() { return "..."; }
}
class Chat extends Animal {
    @Override String crier() { return "Miaou"; }
}

class Demo {
    void exemple() {
        Animal a = new Chat();
        System.out.println(a.crier());   // "Miaou" : choisi à l'exécution
    }
}
```

## Pièges courants

- Croire que les méthodes `static` ou `private` suivent cette règle : elles sont liées à la compilation.
- Confondre redéfinition (dynamique) et surcharge (statique).

## À retenir

- Type réel de l'objet, choisi à l'exécution.
- Ne concerne pas `static`, `private` ni `final`.
