---
mot: "SYMBOLIC"
titre: "git symbolic-ref"
niveau: 3
voir_aussi: [SYMREF]
docs:
  - titre: "Documentation Git – git symbolic-ref"
    url: https://git-scm.com/docs/git-symbolic-ref
defis:
  - affirmation: "Elle renvoie toujours une empreinte."
    reponse: faux
    explication: "Elle renvoie un nom de référence."
    phrase: "Faire pointer `HEAD` hors de `refs/`."
  - affirmation: "Utile dans les scripts."
    reponse: vrai
    explication: "Elle lit la cible de HEAD."
    phrase: "Elle lit la cible de HEAD."
---

## Définition

**`git symbolic-ref`** **lit ou change la cible** d'une référence symbolique.

## Analogie

Réorienter un panneau indicateur.

## En pratique

```bash
git symbolic-ref --short HEAD
```

## Pièges courants

- Faire pointer `HEAD` hors de `refs/`.
- L'utiliser pour une référence ordinaire.

## À retenir

- Elle lit la cible de HEAD.
- Elle échoue en HEAD détaché.
