---
mot: "VARIABLE"
titre: "Variable"
niveau: 1
voir_aussi: ["TYPE", "STRING", "INT", "CONSTANTE"]
docs:
  - titre: The Java Tutorials – Variables
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html
defis:
  - affirmation: "En Java, on peut lire une variable locale avant de lui avoir donné une valeur."
    reponse: faux
    explication: "Le compilateur refuse : « variable might not have been initialized »."
    phrase: "Lire une variable locale avant de lui donner une valeur : le compilateur refuse de compiler."
  - affirmation: "Une variable a un nom, un type et une valeur qui peut changer."
    reponse: vrai
    explication: "C'est ce qui la distingue d'une constante."
    phrase: "Un nom, un type, une valeur."
---

## Définition

Une **variable** est une **case nommée** de la mémoire qui garde une valeur. On la déclare avec son **type**, puis on peut en changer la valeur au fil du programme.

## Analogie

Une boîte étiquetée : l'étiquette est le nom, le contenu peut être remplacé, mais la boîte ne change pas de forme.

## En Java

```java
class Demo {
    void exemple() {
        int age = 36;      // déclaration et valeur de départ
        age = age + 1;     // la valeur change : 37
    }
}
```

## Pièges courants

- Lire une variable locale avant de lui donner une valeur : le compilateur refuse de compiler.
- Utiliser le même nom deux fois dans la même portée : Java refuse de redéclarer une variable locale.

## À retenir

- Un nom, un type, une valeur.
- On lui donne une valeur avant de la lire.
