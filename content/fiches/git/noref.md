---
mot: "NOREF"
titre: "--no-deref"
niveau: 3
voir_aussi: [SYMBOLIC, ORPHAN]
docs:
  - titre: "Documentation Git – --no-deref"
    url: https://git-scm.com/docs/git-update-ref
defis:
  - affirmation: "`--no-deref` met à jour la branche pointée."
    reponse: faux
    explication: "Il modifie HEAD lui-même."
    phrase: "Détacher HEAD sans le vouloir."
  - affirmation: "C'est de la plomberie."
    reponse: vrai
    explication: "La cible n'est pas modifiée."
    phrase: "La cible n'est pas modifiée."
---

## Définition

**`--no-deref`** agit sur la **référence symbolique elle-même**, sans la suivre.

## Analogie

Changer le panneau, pas la ville qu'il indique.

## En pratique

```bash
git update-ref --no-deref HEAD a1b2c3d
```

## Pièges courants

- Détacher HEAD sans le vouloir.
- L'employer sur une référence ordinaire.

## À retenir

- La cible n'est pas modifiée.
- HEAD devient alors directe.
