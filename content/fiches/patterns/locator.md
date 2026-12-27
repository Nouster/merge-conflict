---
mot: "LOCATOR"
titre: "Localisateur"
niveau: 2
voir_aussi: ["RELEASE", "TOOLKIT", "REUSING"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "La signature d'une classe ne montre pas ce qu'elle cherche dans le locator."
    reponse: vrai
    explication: "C'est le défaut."
    phrase: "Dépendances cachées."
  - affirmation: "Le locator rend les dépendances visibles."
    reponse: faux
    explication: "Il les cache."
    phrase: "L'appeler de partout."
---

## Définition

Un **Service Locator** : un annuaire qu'on **interroge** pour obtenir ses dépendances.

## Analogie

Le standard qui donne un numéro.

## En Java

```java
class Locator {
    private final java.util.Map<Class<?>, Object> services = new java.util.HashMap<>();
    <T> T get(Class<T> t) { return t.cast(services.get(t)); }
}
```

## Pièges courants

- L'appeler de partout.
- Oublier un enregistrement.

## À retenir

- Dépendances cachées.
- L'injection est souvent préférable.
