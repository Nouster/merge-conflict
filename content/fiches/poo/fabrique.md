---
mot: FABRIQUE
titre: Fabrique (Factory)
niveau: 3
voir_aussi: [NEW, INTERFACE, COUPLAGE, SINGLETON]
docs:
  - titre: Wikipédia – Fabrique (patron de conception)
    url: https://fr.wikipedia.org/wiki/Fabrique_(patron_de_conception)
defis:
  - affirmation: "`List.of(...)` et `LocalDate.of(...)` sont des méthodes de fabrique."
    reponse: vrai
    explication: "Le JDK en est plein."
    phrase: "Le JDK en est plein : `List.of(...)`, `Optional.of(...)`, `LocalDate.of(...)`."
  - affirmation: "Une fabrique est utile même pour une seule classe qui ne changera jamais."
    reponse: faux
    explication: "Elle ajoute alors une complexité inutile."
    phrase: "Créer une fabrique pour une seule classe qui ne changera jamais : complexité inutile."
---

## Définition

Une fabrique est un patron de conception qui **centralise la création d'objets**. Au lieu de disperser des `new ClasseConcrete(...)`, on demande l'objet à une méthode qui choisit quelle classe instancier. Le code appelant ne connaît que l'interface commune.

## Analogie

Commander « un café » au comptoir : le barista choisit la machine et la tasse. On n'a pas besoin de savoir qu'il y a trois machines différentes.

## En Java

```java
interface Forme {
    double aire();
}

record Cercle(double r) implements Forme {
    public double aire() { return Math.PI * r * r; }
}

record Carre(double cote) implements Forme {
    public double aire() { return cote * cote; }
}

final class Formes {
    private Formes() { }

    // Méthode de fabrique statique
    static Forme creer(String type, double taille) {
        return switch (type) {
            case "cercle" -> new Cercle(taille);
            case "carre" -> new Carre(taille);
            default -> throw new IllegalArgumentException("Forme inconnue : " + type);
        };
    }
}

// Forme f = Formes.creer("cercle", 2);
```

## Pièges courants

- Une fabrique géante avec un `switch` qui grossit à chaque nouveau type : envisager un registre ou une fabrique par famille.
- Créer une fabrique pour une seule classe qui ne changera jamais : complexité inutile.

## À retenir

- Centralise les `new`, renvoie une interface.
- Le JDK en est plein : `List.of(...)`, `Optional.of(...)`, `LocalDate.of(...)`.
- Facilite les évolutions : ajouter un type ne touche que la fabrique.
