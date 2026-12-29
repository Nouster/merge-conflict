---
mot: SERVANT
titre: Servant
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Servant
  url: https://en.wikipedia.org/wiki/Servant_(design_pattern)
defis:
- affirmation: Un même serviteur peut agir sur toute classe qui offre l'interface attendue.
  reponse: vrai
  explication: Un comportement, plusieurs classes servies.
  phrase: Un comportement, plusieurs classes servies.
- affirmation: Chaque classe doit recopier le comportement pour être servie.
  reponse: faux
  explication: Le confier à un objet qui les sert.
  phrase: 'Recopier le même comportement dans chaque classe : le confier à un objet qui les sert.'
---

## Définition

Le patron Servant **place un comportement commun dans un objet à part, qui agit sur plusieurs classes**. Celles-ci évitent de le coder chacune et n'offrent qu'une petite interface.

## Analogie

Un voiturier gare n'importe quelle voiture, pourvu qu'on lui donne la clé.

## En Java

```java
class Demo {
    interface Movable { void setX(int x); }
    static class Mover { // le serviteur
        void moveTo(Movable m, int x) { m.setX(x); }
    }
}
```

## Pièges courants

- Recopier le même comportement dans chaque classe : le confier à un objet qui les sert.
- Laisser le serviteur manipuler les champs internes : passer par une interface dédiée.

## À retenir

- Un comportement, plusieurs classes servies.
- Les classes servies exposent une interface.
