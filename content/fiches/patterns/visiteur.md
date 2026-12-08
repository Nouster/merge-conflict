---
mot: VISITEUR
titre: Visiteur
niveau: 3
voir_aussi: [COMPOSITE, INTERPRETE, ITERATEUR]
docs:
  - titre: Refactoring.Guru – Visiteur
    url: https://refactoring.guru/fr/design-patterns/visitor
defis:
  - affirmation: "Le Visiteur convient quand on ajoute souvent de nouvelles classes."
    reponse: faux
    explication: "Chaque visiteur doit alors être modifié."
    phrase: "L'utiliser quand on ajoute souvent de nouvelles classes : chaque visiteur doit alors être modifié."
  - affirmation: "Le Visiteur ajoute des opérations sans modifier les classes visitées."
    reponse: vrai
    explication: "Grâce au double dispatch."
    phrase: "Ajouter des opérations sans modifier les classes."
---

## Définition

Le **Visiteur** permet d'ajouter de **nouvelles opérations** à une hiérarchie de classes **sans la modifier**. Chaque classe accepte un visiteur (`accept`) et appelle la méthode qui la concerne : c'est le **double dispatch**. Ajouter une opération = écrire un nouveau visiteur. En Java 21, le `switch` sur des types scellés offre souvent une alternative plus simple.

## Analogie

Un inspecteur des impôts qui visite des commerces : la boulangerie et le garage ne changent pas leur fonctionnement, c'est l'inspecteur qui sait comment traiter chacun.

## En Java

```java
interface Forme {
    <R> R accepter(Visiteur<R> v);
}

record Cercle(double r) implements Forme {
    public <R> R accepter(Visiteur<R> v) { return v.visiter(this); }
}

record Rectangle(double l, double h) implements Forme {
    public <R> R accepter(Visiteur<R> v) { return v.visiter(this); }
}

interface Visiteur<R> {
    R visiter(Cercle c);
    R visiter(Rectangle r);
}

// Nouvelle opération sans toucher aux formes
class Aire implements Visiteur<Double> {
    public Double visiter(Cercle c) { return Math.PI * c.r() * c.r(); }
    public Double visiter(Rectangle r) { return r.l() * r.h(); }
}

class EnTexte implements Visiteur<String> {
    public String visiter(Cercle c) { return "cercle de rayon " + c.r(); }
    public String visiter(Rectangle r) { return "rectangle " + r.l() + "×" + r.h(); }
}

// new Cercle(2).accepter(new Aire());
```

## Pièges courants

- L'utiliser quand on ajoute souvent de nouvelles classes : chaque visiteur doit alors être modifié.
- Oublier une méthode `visiter` pour une nouvelle classe : erreur de compilation partout (c'est voulu, mais coûteux).
- Ignorer le `switch` sur une interface `sealed`, souvent plus lisible en Java récent.

## À retenir

- Ajouter des opérations sans modifier les classes.
- Double dispatch : `accept` puis `visit`.
- Adapté aux hiérarchies stables, aux opérations nombreuses.
