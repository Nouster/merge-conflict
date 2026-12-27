---
mot: "FAST"
titre: "Rapide"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "La double vérification exige un champ `volatile`."
    reponse: vrai
    explication: "Sinon objet partiel."
    phrase: "Cas courant."
  - affirmation: "Le chemin rapide peut ignorer la visibilité."
    reponse: faux
    explication: "Non."
    phrase: "Optimiser le cas rare."
---

## Définition

Le **chemin rapide** traite le **cas courant** sans surcoût.

## Analogie

La file express.

## En Java

```java
class Fp { volatile Object value; Object get() { Object v = value; if (v != null) return v; synchronized (this) { if (value == null) value = new Object(); return value; } } }
```

## Pièges courants

- Optimiser le cas rare.
- Sans mesure.

## À retenir

- Cas courant.
- `volatile`.
