---
mot: PATRON
titre: Patron de conception
niveau: 1
voir_aussi: [GOF, CREATION, CONCEPTION]
docs:
  - titre: Wikipédia – Patron de conception
    url: https://fr.wikipedia.org/wiki/Patron_de_conception
  - titre: Refactoring.Guru – Patrons de conception
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un patron est un plan à adapter, pas du code à copier."
    reponse: vrai
    explication: "Chaque contexte est différent."
    phrase: "Un plan à adapter, pas du code à copier."
  - affirmation: "On nomme une classe d'après son patron, comme `FooSingletonFactoryImpl`."
    reponse: faux
    explication: "On la nomme d'après son rôle métier."
    phrase: "Nommer une classe d'après le patron (`FooSingletonFactoryImpl`) plutôt que d'après son rôle métier."
---

## Définition

Un **patron de conception** (*design pattern*) est une **solution éprouvée** à un problème de conception qui revient souvent. Chaque patron a un **nom**, décrit le **problème**, la **solution** (rôles des classes) et ses **conséquences**. Ce n'est pas du code à copier, mais un plan à adapter.

## Analogie

Un patron de couture : il ne fournit pas le vêtement, mais un modèle éprouvé qu'on découpe dans son propre tissu, à sa taille.

## En Java

```java
// Problème récurrent : construire un objet aux nombreux paramètres optionnels.
// Patron qui y répond : le Monteur (Builder).

class Pizza {
    private final String taille;
    private final boolean fromage;
    private final boolean champignons;

    private Pizza(Builder b) {
        taille = b.taille;
        fromage = b.fromage;
        champignons = b.champignons;
    }

    static Builder builder(String taille) {
        return new Builder(taille);
    }

    static class Builder {
        private final String taille;
        private boolean fromage, champignons;

        Builder(String taille) { this.taille = taille; }
        Builder fromage() { fromage = true; return this; }
        Builder champignons() { champignons = true; return this; }
        Pizza construire() { return new Pizza(this); }
    }
}

// Pizza p = Pizza.builder("grande").fromage().construire();
```

## Pièges courants

- Chercher un problème pour placer un patron qu'on vient d'apprendre.
- Copier une implémentation de référence sans l'adapter au contexte.
- Nommer une classe d'après le patron (`FooSingletonFactoryImpl`) plutôt que d'après son rôle métier.

## À retenir

- Nom + problème + solution + conséquences.
- Un plan à adapter, pas du code à copier.
- Utile surtout pour se comprendre en équipe.
