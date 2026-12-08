---
mot: SOLID
titre: Principes SOLID
niveau: 3
voir_aussi: [INJECTION, STRATEGIE, ARCHITECTURE]
docs:
  - titre: Wikipédia – SOLID (informatique)
    url: https://fr.wikipedia.org/wiki/SOLID_(informatique)
defis:
  - affirmation: "Inversion de dépendances et injection de dépendances, c'est la même chose."
    reponse: faux
    explication: "L'une est un principe, l'autre une technique."
    phrase: "Confondre inversion de dépendances (principe) et injection de dépendances (technique)."
  - affirmation: "SOLID se dose selon la taille du projet."
    reponse: vrai
    explication: "Appliqué de façon dogmatique, il multiplie les interfaces."
    phrase: "Avec mesure, selon la taille du projet."
---

## Définition

**SOLID** regroupe cinq principes de conception orientée objet : **S**ingle responsibility (une classe, une raison de changer), **O**pen/closed (ouvert à l'extension, fermé à la modification), **L**iskov substitution (une classe fille remplace sa mère sans surprise), **I**nterface segregation (de petites interfaces ciblées), **D**ependency inversion (dépendre d'abstractions).

## Analogie

Les règles d'une cuisine professionnelle : chaque poste a un rôle, on ajoute un plat sans réorganiser la cuisine, et un commis peut remplacer un autre au même poste.

## En Java

```java
// O + D : ajouter un format = une nouvelle classe, Rapport ne change pas
interface Exporteur {
    String exporter(String contenu);
}

class Csv implements Exporteur {
    public String exporter(String c) { return c.replace(' ', ';'); }
}

class Json implements Exporteur {
    public String exporter(String c) { return "{\"contenu\": \"" + c + "\"}"; }
}

// S : Rapport assemble le contenu, l'export est la responsabilité d'un autre
class Rapport {
    private final Exporteur exporteur;   // D : dépend d'une abstraction

    Rapport(Exporteur exporteur) { this.exporteur = exporteur; }

    String generer() {
        return exporteur.exporter("ventes 42");
    }
}

// I : des interfaces petites et ciblées plutôt qu'une interface fourre-tout
interface Lisible { String lire(); }
interface Ecrivable { void ecrire(String s); }
```

## Pièges courants

- Les appliquer de façon dogmatique : des dizaines d'interfaces à une méthode pour un petit programme.
- Violer Liskov : une classe fille qui lève une exception là où la mère fonctionnait.
- Confondre inversion de dépendances (principe) et injection de dépendances (technique).

## À retenir

- S-O-L-I-D : cinq principes, un seul but : du code facile à changer.
- Dépendre d'abstractions, pas de classes concrètes.
- Avec mesure, selon la taille du projet.
