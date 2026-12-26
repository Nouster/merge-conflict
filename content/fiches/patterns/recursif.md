---
mot: RECURSIF
titre: Appel récursif
niveau: 3
voir_aussi: ["COMPOSITE", "NOEUD", "VISITEUR"]
docs:
  - titre: Wikipédia – Algorithme récursif
    url: https://fr.wikipedia.org/wiki/Algorithme_r%C3%A9cursif
defis:
  - affirmation: "Un appel récursif sur un arbre n'a pas besoin de cas d'arrêt."
    reponse: faux
    explication: "Ce sont les feuilles qui arrêtent la récursion."
    phrase: "Les feuilles arrêtent la récursion."
  - affirmation: "Dans un Composite, le composite appelle la même méthode sur chacun de ses enfants."
    reponse: vrai
    explication: "Le traitement descend ainsi tout l'arbre."
    phrase: "Le composite appelle la même méthode sur chacun de ses enfants."
---

## Définition

Un appel est **récursif** quand une méthode **s'appelle elle-même**, directement ou par ses enfants. Dans le Composite, la `taille()` d'un dossier appelle la `taille()` de chaque enfant : le calcul descend jusqu'aux **feuilles**, qui arrêtent la récursion.

## Analogie

Ranger une pile de cartons : tu ouvres un carton, et s'il contient d'autres cartons, tu recommences avec chacun.

## En Java

```java
import java.util.List;

interface Element { long taille(); }

record Fichier(long octets) implements Element {
    public long taille() { return octets; }     // feuille : fin de la récursion
}

record Dossier(List<Element> enfants) implements Element {
    public long taille() {
        long total = 0;
        for (Element e : enfants) total += e.taille();   // appel récursif sur chaque enfant
        return total;
    }
}
```

## Pièges courants

- Oublier le cas d'arrêt : l'appel ne se termine jamais.
- Construire un arbre qui contient un cycle : la récursion tourne en boucle.

## À retenir

- Les feuilles arrêtent la récursion.
- Le composite appelle la même méthode sur chacun de ses enfants.
