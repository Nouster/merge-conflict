---
mot: "HAMMER"
titre: "Marteau doré"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Choisir l'outil d'après l'habitude peut mener à une mauvaise conception."
    reponse: vrai
    explication: "C'est l'anti-patron."
    phrase: "Partir du problème."
  - affirmation: "Un bon développeur n'a besoin que d'un outil."
    reponse: faux
    explication: "Il choisit selon le problème."
    phrase: "Mettre son patron préféré partout."
---

## Définition

Le **marteau doré** : employer **le même outil pour tout**.

## Analogie

Planter des clous et des vis avec le même marteau.

## En Java

```java
class Tool {
    String sort(String s) { return s.strip(); }   // l'outil adapté, sans cérémonie
}
```

## Pièges courants

- Mettre son patron préféré partout.
- Refuser un outil nouveau.

## À retenir

- Partir du problème.
- Comparer plusieurs outils.
