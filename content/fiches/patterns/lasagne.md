---
mot: LASAGNE
titre: Code lasagne
niveau: 1
voir_aussi: [SPAGHETTI, ANTIPATTERN, KISS]
docs:
  - titre: Wikipédia – Code lasagne
    url: https://en.wikipedia.org/wiki/Spaghetti_code#Lasagna_code
defis:
  - affirmation: "Plus un code a de couches, mieux il est conçu."
    reponse: faux
    explication: "Trop de couches inutiles, c'est le code lasagne."
    phrase: "Trop de couches inutiles, c'est le code lasagne."
  - affirmation: "Une couche qui ne fait que transmettre l'appel peut souvent être supprimée."
    reponse: vrai
    explication: "Elle n'apporte rien."
    phrase: "Une couche qui ne fait que transmettre peut souvent disparaître."
---

## Définition

Le code **lasagne** est l'inverse du spaghetti : **trop de couches** empilées. Chaque couche ne fait que **passer l'appel** à la suivante, et le moindre changement oblige à les traverser toutes.

## Analogie

Un formulaire qui passe par six bureaux pour un simple tampon : chaque bureau le transmet au suivant.

## En Java

```java
class Controleur { Service s = new Service(); String nom(int id) { return s.nom(id); } }
class Service { Gestionnaire g = new Gestionnaire(); String nom(int id) { return g.nom(id); } }
class Gestionnaire { Depot d = new Depot(); String nom(int id) { return d.nom(id); } }
class Depot { String nom(int id) { return "Ada"; } }
// Trois couches qui ne font que transmettre : ajouter un champ oblige à les modifier toutes.
```

## Pièges courants

- Ajouter une couche « au cas où », sans rôle précis.
- Croire qu'un code est bien rangé parce qu'il a beaucoup de couches.

## À retenir

- Trop de couches inutiles, c'est le code lasagne.
- Une couche qui ne fait que transmettre peut souvent disparaître.
