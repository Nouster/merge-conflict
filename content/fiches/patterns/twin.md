---
mot: TWIN
titre: Twin
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Twin
  url: https://en.wikipedia.org/wiki/Twin_pattern
defis:
- affirmation: Twin permet de réunir le comportement de deux classes sans héritage multiple.
  reponse: vrai
  explication: Deux objets liés jouent un seul rôle.
  phrase: Deux objets liés jouent un seul rôle.
- affirmation: Les deux objets fonctionnent sans avoir à se référencer.
  reponse: faux
  explication: Initialiser les références croisées dès leur création.
  phrase: 'Oublier de relier les deux objets : initialiser les références croisées dès leur création.'
---

## Définition

Le patron Twin **relie deux objets qui agissent comme un seul** pour simuler l'héritage multiple. Chacun hérite d'une classe différente et délègue à l'autre.

## Analogie

Deux collègues en binôme, chacun avec son métier, qui se présentent comme une seule équipe.

## En Java

```java
class Demo {
    static class Sprite { void draw() {} }
    static class Ball extends Sprite { Runner twin; } // partenaire lié
    static class Runner extends Thread {
        Ball twin;
        public void run() { twin.draw(); }
    }
}
```

## Pièges courants

- Oublier de relier les deux objets : initialiser les références croisées dès leur création.
- L'utiliser là où une interface suffit : réserver ce patron aux deux classes à hériter.

## À retenir

- Deux objets liés jouent un seul rôle.
- Il contourne l'absence d'héritage multiple.
