---
mot: "APPLY"
titre: "git apply"
niveau: 3
voir_aussi: [CHECK, SERIES]
docs:
  - titre: "Documentation Git – git apply"
    url: https://git-scm.com/docs/git-apply
defis:
  - affirmation: "`git apply` valide le changement."
    reponse: faux
    explication: "Il modifie seulement les fichiers."
    phrase: "Appliquer sans `--check` sur une base différente."
  - affirmation: "`--3way` aide en cas d'écart."
    reponse: vrai
    explication: "Il ne crée pas de commit."
    phrase: "Il ne crée pas de commit."
---

## Définition

**`git apply`** **applique un correctif** aux fichiers, sans créer de commit.

## Analogie

Coudre la pièce sans signer l'ouvrage.

## En pratique

```bash
git apply --check fix.patch
git apply fix.patch
```

## Pièges courants

- Appliquer sans `--check` sur une base différente.
- Attendre un commit.

## À retenir

- Il ne crée pas de commit.
- `git am` le fait.
