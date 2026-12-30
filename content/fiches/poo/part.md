---
mot: PART
titre: "Partie d'un tout"
niveau: 2
voir_aussi: [HASA, COUPLING]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "Une partie composée est créée par le tout."
    reponse: vrai
    explication: "Le tout fait le `new`."
    phrase: "Elle appartient au tout."
  - affirmation: "Toute partie survit à son tout."
    reponse: faux
    explication: "C'est le cas de l'agrégation."
    phrase: "Exposer la partie pour qu'on la modifie de l'extérieur."
---

## Définition

Dans une composition, la partie est **un objet contenu** dont le tout gère la vie.

## Analogie

Une pièce dans un moteur.

## En Java

```java
class Moteur { }
class Voiture { private final Moteur m = new Moteur(); }
```

## Pièges courants

- Exposer la partie pour qu'on la modifie de l'extérieur.
- Partager une même partie entre deux touts.

## À retenir

- Elle appartient au tout.
- Elle disparaît avec lui.
