---
mot: INJECTION
titre: Injection de dépendances
niveau: 3
voir_aussi: [SOLID, REPOSITORY, SINGLETON]
docs:
  - titre: Martin Fowler – Inversion of Control Containers and the Dependency Injection pattern
    url: https://martinfowler.com/articles/injection.html
defis:
  - affirmation: "L'injection par champ (`@Autowired` sur un attribut privé) est la forme recommandée."
    reponse: faux
    explication: "Dépendances cachées ; on préfère le constructeur."
    phrase: "Injecter par champ (`@Autowired` sur un attribut privé) : dépendances cachées, objet testable seulement avec Spring."
  - affirmation: "L'injection de dépendances rend le code testable."
    reponse: vrai
    explication: "On remplace les dépendances par des doublures."
    phrase: "Rend le code testable et configurable."
---

## Définition

L'**injection de dépendances** consiste à **fournir** à un objet les objets dont il a besoin, au lieu qu'il les crée lui-même avec `new`. Le plus souvent, on les passe **au constructeur**. Un conteneur comme Spring peut faire ce câblage automatiquement (`@Autowired`, ou un constructeur unique). Le code devient testable : on injecte des doublures dans les tests.

## Analogie

Un restaurant qui se fait livrer ses ingrédients : le cuisinier ne va pas lui-même à la ferme, il reçoit ce dont il a besoin et peut changer de fournisseur sans changer ses recettes.

## En Java

```java
interface Horloge {
    int heure();
}

class HorlogeSysteme implements Horloge {
    public int heure() { return java.time.LocalTime.now().getHour(); }
}

class Accueil {
    private final Horloge horloge;

    // Injection par constructeur : la dépendance est visible et obligatoire
    Accueil(Horloge horloge) {
        this.horloge = horloge;
    }

    String message() {
        return horloge.heure() < 18 ? "Bonjour" : "Bonsoir";
    }
}

class Application {
    static void main(String[] args) {
        Accueil accueil = new Accueil(new HorlogeSysteme()); // câblage au démarrage
        System.out.println(accueil.message());
        // Dans un test : new Accueil(() -> 20).message() → "Bonsoir"
    }
}
```

## Pièges courants

- Injecter par champ (`@Autowired` sur un attribut privé) : dépendances cachées, objet testable seulement avec Spring.
- Injecter le conteneur lui-même et y chercher les objets (Service Locator).
- Créer des dépendances circulaires entre services.

## À retenir

- Recevoir ses dépendances au lieu de les créer.
- Par constructeur, de préférence.
- Rend le code testable et configurable.
