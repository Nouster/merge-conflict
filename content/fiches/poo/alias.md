---
mot: ALIAS
titre: Alias
niveau: 2
voir_aussi: [REFERENCE, IMMUTABLE, DEEPCOPY, DEFENSIVE]
docs:
  - titre: The Java Tutorials – Variables
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html
defis:
  - affirmation: "`b = a` crée une copie indépendante de l'objet `a`."
    reponse: faux
    explication: "Elle ne copie que la référence : `a` et `b` désignent le même objet."
    phrase: "Renvoyer un attribut modifiable dans un getter : l'appelant peut le changer sans passer par la classe."
  - affirmation: "Un objet immuable évite les surprises d'alias."
    reponse: vrai
    explication: "Même partagé, il ne peut pas être modifié par l'une des références."
    phrase: "Remède : copie ou objet immuable."
---

## Définition

On parle d'**alias** quand **deux références désignent le même objet**. Toute modification faite par l'une est **visible par l'autre**. C'est utile pour partager, source de bugs quand on ne s'y attend pas.

## Analogie

Deux clés du même appartement : si l'une des personnes déplace un meuble, l'autre le voit.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Demo {
    void exemple() {
        List<String> a = new ArrayList<>();
        List<String> b = a;            // alias, pas une copie
        b.add("x");
        System.out.println(a.size());  // 1
    }
}
```

## Pièges courants

- Renvoyer un attribut modifiable dans un getter : l'appelant peut le changer sans passer par la classe.
- Croire qu'une affectation copie l'objet.

## À retenir

- Même objet, deux noms.
- Remède : copie ou objet immuable.
