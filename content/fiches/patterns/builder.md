---
mot: BUILDER
titre: Builder
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Builder
  url: https://refactoring.guru/fr/design-patterns/builder
defis:
- affirmation: Un Builder rend lisible la création d'un objet aux nombreux paramètres facultatifs.
  reponse: vrai
  explication: Construction pas à pas, résultat à la fin.
  phrase: Construction pas à pas, résultat à la fin.
- affirmation: La chaîne d'appels donne l'objet fini même sans appeler build.
  reponse: faux
  explication: Terminer la chaîne pour obtenir l'objet.
  phrase: 'Oublier d''appeler build : terminer la chaîne pour obtenir l''objet.'
---

## Définition

Le Builder **construit un objet étape par étape avant de le livrer**. Il remplace les constructeurs aux longues listes de paramètres par des appels nommés et lisibles.

## Analogie

Au comptoir à sandwichs, on choisit le pain puis la garniture avant de recevoir le tout.

## En Java

```java
class Pizza {
    static class Builder {
        private final StringBuilder parts = new StringBuilder("pâte");
        Builder add(String t) { parts.append(", ").append(t); return this; }
        String build() { return parts.toString(); } // livre le résultat fini
    }
}
```

## Pièges courants

- Oublier d'appeler build : terminer la chaîne pour obtenir l'objet.
- Créer un Builder pour deux champs : garder un constructeur simple dans ce cas.

## À retenir

- Construction pas à pas, résultat à la fin.
- Utile avec beaucoup de paramètres facultatifs.
