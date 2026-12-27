---
mot: WARNING
titre: "Warning (avertissement)"
niveau: 1
voir_aussi: [ERROR, WARN, LINT]
docs:
  - titre: "pytest – How to capture warnings"
    url: https://docs.pytest.org/en/stable/how-to/capture-warnings.html
defis:
  - affirmation: "Un warning n'arrête pas le build par défaut."
    reponse: vrai
    explication: "Sauf réglage comme `-Werror`."
    phrase: "Un warning n'arrête pas le build par défaut."
  - affirmation: "Masquer un avertissement corrige sa cause."
    reponse: faux
    explication: "Il ne fait que le cacher."
    phrase: "Les masquer tous au lieu d'en corriger la cause."
---

## Définition

Un **warning** **signale un risque sans arrêter l'exécution**. Il annonce souvent un problème futur, par exemple une méthode dépréciée.

## Analogie

Le voyant de réserve d'essence : on roule encore, mais pas pour longtemps.

## En Java

```java
class Ancien {
    @Deprecated
    static int total() { return 0; }
}

class Client {
    @SuppressWarnings("deprecation") // masque l'avertissement
    int lire() { return Ancien.total(); }
}
```

## Pièges courants

- Ignorer les avertissements jusqu'à ce qu'ils deviennent des erreurs.
- Les masquer tous au lieu d'en corriger la cause.

## À retenir

- Un warning n'arrête pas le build par défaut.
- Le lire et corriger la cause.
