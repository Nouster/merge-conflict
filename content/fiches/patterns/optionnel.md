---
mot: OPTIONNEL
titre: Paramètre optionnel
niveau: 2
voir_aussi: [MONTEUR, BUILDER, CHAINAGE]
docs:
  - titre: Refactoring.Guru – Monteur
    url: https://refactoring.guru/fr/design-patterns/builder
defis:
  - affirmation: "Java permet de donner une valeur par défaut à un paramètre de méthode."
    reponse: faux
    explication: "Non : on passe par la surcharge ou un Builder."
    phrase: "Java n'a pas de valeur par défaut pour les paramètres."
  - affirmation: "Avec un Builder, un paramètre optionnel non donné garde sa valeur par défaut."
    reponse: vrai
    explication: "Défini dans le Builder."
    phrase: "Avec un Builder, un paramètre optionnel garde sa valeur par défaut."
---

## Définition

Un paramètre **optionnel** est un paramètre qu'on peut **omettre**. Java n'a pas de valeur par défaut pour les paramètres : on s'en sort avec la **surcharge** (constructeurs « télescopiques ») ou, mieux quand ils sont nombreux, avec un **Builder**.

## Analogie

Un formulaire d'inscription : nom et e-mail obligatoires, téléphone facultatif.

## En Java

```java
class Compte {
    private final String email;
    private String telephone = "";      // optionnel : valeur par défaut

    private Compte(String email) { this.email = email; }

    static class Builder {
        private final Compte c;
        Builder(String email) { c = new Compte(email); }   // l'obligatoire au départ
        Builder telephone(String t) { c.telephone = t; return this; }
        Compte build() { return c; }
    }
}
```

## Pièges courants

- Croire que Java accepte des valeurs par défaut pour les paramètres.
- Passer `null` pour « ne rien donner » : on finit par une `NullPointerException`.

## À retenir

- Java n'a pas de valeur par défaut pour les paramètres.
- Avec un Builder, un paramètre optionnel garde sa valeur par défaut.
