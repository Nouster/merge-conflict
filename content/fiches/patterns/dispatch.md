---
mot: DISPATCH
titre: Double dispatch
niveau: 3
voir_aussi: [VISITEUR, ACCEPTER, COMPOSITE]
docs:
  - titre: Refactoring.Guru – Visiteur et double dispatch
    url: https://refactoring.guru/fr/design-patterns/visitor-double-dispatch
defis:
  - affirmation: "En Java, la surcharge choisit la méthode selon le type réel de l'argument à l'exécution."
    reponse: faux
    explication: "Elle choisit selon le type déclaré, à la compilation."
    phrase: "La surcharge est choisie à la compilation, selon le type déclaré."
  - affirmation: "Le Visiteur choisit la méthode selon deux types : l'élément et le visiteur."
    reponse: vrai
    explication: "Deux appels successifs, d'où « double »."
    phrase: "Le Visiteur choisit la méthode selon deux types : l'élément et le visiteur."
---

## Définition

Le **dispatch** est le choix de la méthode à exécuter. Java fait un dispatch **simple** : il regarde le type réel de l'objet appelé, mais seulement le type **déclaré** des arguments. Le Visiteur obtient un **double dispatch** avec deux appels : `element.accepter(v)` choisit selon l'élément, puis `v.visiter(this)` selon le visiteur.

## Analogie

Un standard qui te transfère d'abord au bon service (selon toi), puis le service choisit la bonne personne (selon ta demande).

## En Java

```java
interface Visiteur { void visiter(Cercle c); void visiter(Carre c); }

interface Forme { void accepter(Visiteur v); }

class Cercle implements Forme {
    public void accepter(Visiteur v) { v.visiter(this); }   // ici, this est un Cercle : la bonne surcharge est choisie
}
class Carre implements Forme {
    public void accepter(Visiteur v) { v.visiter(this); }
}

class Aire implements Visiteur {
    public void visiter(Cercle c) { System.out.println("π r²"); }
    public void visiter(Carre c) { System.out.println("c²"); }
}
// for (Forme f : formes) f.accepter(new Aire());  → 1er choix : f ; 2e choix : la surcharge
```

## Pièges courants

- Croire que `visiteur.visiter(forme)` choisit la surcharge selon le type réel : il prend le type déclaré.
- Oublier d'écrire `accepter` dans une nouvelle classe d'élément.

## À retenir

- La surcharge est choisie à la compilation, selon le type déclaré.
- Le Visiteur choisit la méthode selon deux types : l'élément et le visiteur.
