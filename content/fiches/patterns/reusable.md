---
mot: "REUSABLE"
titre: "Réutilisable"
niveau: 1
voir_aussi: ["PATTERN", "CLASS"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une fonction sans dépendance au contexte se réutilise facilement."
    reponse: vrai
    explication: "Elle ne suppose rien."
    phrase: "Réutiliser évite la duplication."
  - affirmation: "Tout code doit être réutilisable dès le départ."
    reponse: faux
    explication: "C'est prématuré."
    phrase: "Généraliser avant d'avoir un second usage."
---

## Définition

Un code **réutilisable** peut servir **ailleurs sans être recopié**.

## Analogie

Une rallonge qui sert dans toutes les pièces.

## En Java

```java
class Clamp {
    static int of(int v, int min, int max) { return Math.max(min, Math.min(v, max)); }   // générique
}
```

## Pièges courants

- Généraliser avant d'avoir un second usage.
- Coupler l'utilitaire à un contexte.

## À retenir

- Réutiliser évite la duplication.
- Attendre un vrai besoin.
