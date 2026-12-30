---
mot: REFERENCE
titre: Référence
niveau: 2
voir_aussi: [OBJECT, "NULL", PRIMITIVE, VARIABLE]
docs:
  - titre: The Java Tutorials – Variables
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html
defis:
  - affirmation: "Une variable objet contient l'objet lui-même."
    reponse: faux
    explication: "Elle contient une référence vers l'objet, qui se trouve ailleurs en mémoire."
    phrase: "Croire qu'une affectation copie l'objet : `b = a` ne copie que l'adresse."
  - affirmation: "Deux variables peuvent référencer le même objet."
    reponse: vrai
    explication: "Modifier l'objet par l'une se voit par l'autre."
    phrase: "Variable objet = adresse vers l'objet."
---

## Définition

Une **référence** est une **adresse** qui permet de retrouver un objet en mémoire. Une variable de type objet contient une référence, pas l'objet. **Copier la variable copie la référence**, pas l'objet.

## Analogie

Un numéro de casier : deux personnes qui ont le même numéro ouvrent le même casier.

## En Java

```java
class Compteur {
    int valeur;
}

class Demo {
    void exemple() {
        Compteur a = new Compteur();
        Compteur b = a;            // même objet, deux références
        b.valeur = 5;
        System.out.println(a.valeur);   // 5
    }
}
```

## Pièges courants

- Croire qu'une affectation copie l'objet : `b = a` ne copie que l'adresse.
- Perdre toute référence à un objet : il devient candidat à la suppression.

## À retenir

- Variable objet = adresse vers l'objet.
- Plusieurs références, un seul objet.
