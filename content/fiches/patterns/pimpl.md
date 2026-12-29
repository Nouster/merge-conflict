---
mot: PIMPL
titre: Pimpl
niveau: 2
voir_aussi: []
docs:
- titre: en.cppreference.com
  url: https://en.cppreference.com/w/cpp/language/pimpl
defis:
- affirmation: Pointeur vers l'implémentation.
  reponse: vrai
  explication: Pimpl cache l'implémentation d'une classe derrière un pointeur opaque..
  phrase: Pointeur vers l'implémentation.
- affirmation: 'Bonne idée : définir le destructeur dans l''en-tête.'
  reponse: faux
  explication: Unique_ptr refuse un type incomplet.
  phrase: 'Définir le destructeur dans l''en-tête : unique_ptr refuse un type incomplet.'
---

## Définition

**Pimpl** cache l'implémentation d'une classe derrière un pointeur opaque.

## Analogie

Un guichet : le public voit la façade, pas le bureau derrière.

## En pratique

```text
class Widget { struct Impl; std::unique_ptr<Impl> p; }; // détails cachés
```

## Pièges courants

- Définir le destructeur dans l'en-tête : unique_ptr refuse un type incomplet.
- L'employer partout : chaque appel passe par une indirection.

## À retenir

- Pointeur vers l'implémentation.
- Compilation plus rapide.
