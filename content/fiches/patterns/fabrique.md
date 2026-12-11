---
mot: FABRIQUE
titre: Fabrique
niveau: 1
voir_aussi: [CREATION, SINGLETON, STRATEGIE]
docs:
  - titre: Refactoring.Guru – Fabrique
    url: https://refactoring.guru/fr/design-patterns/factory-method
defis:
  - affirmation: "Une fabrique doit renvoyer `null` pour un type inconnu."
    reponse: faux
    explication: "Mieux vaut lever une exception claire."
    phrase: "Renvoyer `null` pour un type inconnu au lieu de lever une exception claire."
  - affirmation: "Avec une fabrique, l'appelant dépend de l'interface, pas des classes concrètes."
    reponse: vrai
    explication: "On peut changer d'implémentation sans le toucher."
    phrase: "L'appelant dépend de l'interface, pas des classes concrètes."
---

## Définition

Une **fabrique** centralise la création d'objets : au lieu d'écrire `new` partout, on appelle une méthode qui choisit et construit la bonne classe. Le code appelant ne dépend plus que d'une interface. Le JDK en est plein : `List.of(...)`, `Integer.valueOf(...)`, `Executors.newFixedThreadPool(...)`.

## Analogie

Commander un café au comptoir : on dit « un expresso », et le barista sait quelle machine, quelle mouture et quelle tasse utiliser.

## En Java

```java
interface Forme {
    double aire();
}

record Cercle(double rayon) implements Forme {
    public double aire() { return Math.PI * rayon * rayon; }
}

record Carre(double cote) implements Forme {
    public double aire() { return cote * cote; }
}

final class Formes {
    private Formes() { }

    // Méthode de fabrique : l'appelant ne connaît pas les classes concrètes
    static Forme creer(String type, double taille) {
        return switch (type) {
            case "cercle" -> new Cercle(taille);
            case "carre" -> new Carre(taille);
            default -> throw new IllegalArgumentException("forme inconnue : " + type);
        };
    }
}

// Forme f = Formes.creer("cercle", 2); f.aire();
```

## Pièges courants

- Créer une fabrique pour une seule classe qui ne changera jamais : complexité inutile.
- Renvoyer `null` pour un type inconnu au lieu de lever une exception claire.
- Multiplier les `if` dans la fabrique au lieu d'enregistrer les types dans une table.

## À retenir

- Remplace `new` par un appel nommé.
- L'appelant dépend de l'interface, pas des classes concrètes.
- Les fabriques statiques du JDK (`of`, `valueOf`) en sont des exemples.
