---
mot: UNIT
titre: "Test unitaire"
niveau: 1
voir_aussi: [PHASE, SNAPSHOT, ARCHIVE]
docs:
  - titre: "docs.junit.org – Test unitaire"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Un test unitaire vise une petite partie isolée."
    reponse: vrai
    explication: "Il est rapide et précis."
    phrase: "Petite unité isolée."
  - affirmation: "Des tests unitaires verts prouvent que tout s'assemble bien."
    reponse: faux
    explication: "Tester les détails internes rend le moindre changement pénible."
    phrase: "Des tests unitaires verts ne prouvent pas que les pièces s'emboîtent."
---

## Définition

Un test **unitaire** vérifie une petite unité isolée. Il est rapide et précis.

## Analogie

Tester chaque ampoule avant de monter le lustre.

## En pratique

```javascript
import assert from "node:assert";
assert.equal(total([2, 3]), 5);
```

## Pièges courants

- Des tests unitaires verts ne prouvent pas que les pièces s'emboîtent.
- Tester les détails internes rend le moindre changement pénible.

## À retenir

- Petite unité isolée.
- Rapide, donc nombreux.
