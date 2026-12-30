---
mot: PROTECTED
titre: protected
niveau: 1
voir_aussi: [PRIVATE, INHERITANCE, ENCAPSULATION]
docs:
  - titre: The Java Tutorials – Controlling Access to Members of a Class
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html
defis:
  - affirmation: "En Java, `protected` donne aussi accès aux classes du même package."
    reponse: vrai
    explication: "Ce point surprend souvent."
    phrase: "En Java, `protected` donne **aussi** accès à toutes les classes du même package, ce qui surprend souvent."
  - affirmation: "`protected` est plus restreint que l'absence de modificateur."
    reponse: faux
    explication: "Il est plus large : il ajoute les classes filles."
    phrase: "Plus large que l'absence de modificateur (package seulement), plus restreint que `public`."
---

## Définition

`protected` rend un membre visible **dans sa classe, dans ses classes filles, et dans tout son package**. Il sert à partager un détail d'implémentation avec les sous-classes sans l'exposer à tout le monde.

## Analogie

Une recette réservée à la famille : les enfants en héritent et peuvent l'adapter, mais elle n'est pas affichée dans la vitrine du restaurant.

## En Java

```java
class Vehicule {
    protected int vitesse;              // visible par les filles

    void accelerer() {
        vitesse += 10;
    }
}

class Moto extends Vehicule {
    void wheeling() {
        if (vitesse > 30) {             // accès direct, hérité
            vitesse -= 5;
        }
    }
}
```

## Pièges courants

- En Java, `protected` donne **aussi** accès à toutes les classes du même package, ce qui surprend souvent.
- Les attributs `protected` lient fortement les filles à la mère : préférer des attributs `private` avec des méthodes `protected`.

## À retenir

- `protected` = classe + classes filles + package.
- Plus large que l'absence de modificateur (package seulement), plus restreint que `public`.
- À utiliser avec parcimonie sur les attributs.
