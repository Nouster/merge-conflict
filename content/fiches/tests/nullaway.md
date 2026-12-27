---
mot: NULLAWAY
titre: "NullAway"
niveau: 3
voir_aussi: ["NULL", LINT, ANALYSIS, BUILD]
docs:
  - titre: "NullAway – dépôt officiel"
    url: https://github.com/uber/NullAway
defis:
  - affirmation: "Dans le code annoté, une référence sans `@Nullable` est supposée non nulle."
    reponse: vrai
    explication: "C'est la convention de départ."
    phrase: "Dans le code annoté, une référence sans `@Nullable` est supposée non nulle."
  - affirmation: "NullAway attend la production pour signaler l'erreur."
    reponse: faux
    explication: "Il agit à la compilation."
    phrase: "L'erreur arrive à la compilation, pas en production."
---

## Définition

NullAway est un **greffon d'Error Prone qui détecte à la compilation les risques de `NullPointerException`**. Il s'appuie sur les annotations `@Nullable`.

## Analogie

Un contrôleur qui vérifie chaque colis fragile avant le départ, pas après la casse.

## En pratique

```text
class Caisse {
    int total(@Nullable Panier panier) {
        return panier.total();   // erreur [NullAway] à la compilation
    }

    int totalSur(@Nullable Panier panier) {
        return panier == null ? 0 : panier.total();   // accepté
    }
}
```

## Pièges courants

- Oublier de déclarer les packages annotés : ils ne sont pas vérifiés.
- Faire taire chaque alerte avec `@SuppressWarnings` au lieu de corriger.

## À retenir

- Dans le code annoté, une référence sans `@Nullable` est supposée non nulle.
- L'erreur arrive à la compilation, pas en production.
