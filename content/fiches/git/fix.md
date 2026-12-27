---
mot: "FIX"
titre: "Commit fix"
niveau: 3
voir_aussi: [CHANGESET, ADMIN]
docs:
  - titre: "Documentation référence – Commit fix"
    url: https://www.conventionalcommits.org/fr/v1.0.0/
defis:
  - affirmation: "`fix:` fait monter la version majeure."
    reponse: faux
    explication: "Il monte le correctif."
    phrase: "Marquer `fix` une nouveauté."
  - affirmation: "`fix!:` signale une rupture."
    reponse: vrai
    explication: "Il monte le numéro de correctif."
    phrase: "Il monte le numéro de correctif."
---

## Définition

**`fix`** annonce une **correction** dans un message de commit conventionnel.

## Analogie

La pastille « réparation ».

## En pratique

```bash
git commit -m "fix: total négatif"
```

## Pièges courants

- Marquer `fix` une nouveauté.
- Décrire « fix » sans dire quoi.

## À retenir

- Il monte le numéro de correctif.
- La description dit ce qui est réparé.
