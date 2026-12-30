---
mot: "REVPARSE"
titre: "git rev-parse"
niveau: 3
voir_aussi: [SYMBOLIC, OID]
docs:
  - titre: "Documentation Git – git rev-parse"
    url: https://git-scm.com/docs/git-rev-parse
defis:
  - affirmation: "`git rev-parse` crée une référence."
    reponse: faux
    explication: "Il ne fait que lire."
    phrase: "Analyser la sortie de `git log` dans un script à sa place."
  - affirmation: "Les scripts s'appuient sur lui."
    reponse: vrai
    explication: "Elle rend l'empreinte complète."
    phrase: "Elle rend l'empreinte complète."
---

## Définition

**`git rev-parse`** **traduit une écriture** (branche, `HEAD~2`) en identifiant.

## Analogie

L'annuaire qui rend le numéro d'un nom.

## En pratique

```bash
git rev-parse HEAD
git rev-parse --abbrev-ref HEAD
```

## Pièges courants

- Analyser la sortie de `git log` dans un script à sa place.
- Oublier `--verify` pour tester une référence.

## À retenir

- Elle rend l'empreinte complète.
- `--show-toplevel` donne la racine.
