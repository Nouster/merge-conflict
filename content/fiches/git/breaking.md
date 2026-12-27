---
mot: "BREAKING"
titre: "Changement cassant"
niveau: 2
voir_aussi: [MAJOR, SEMVER]
docs:
  - titre: "Documentation référence – Changement cassant"
    url: https://www.conventionalcommits.org/fr/v1.0.0/
defis:
  - affirmation: "Un changement cassant passe en version corrective."
    reponse: faux
    explication: "Il demande une version majeure."
    phrase: "Le livrer dans une version mineure."
  - affirmation: "Il se documente dans les notes."
    reponse: vrai
    explication: "Il fait monter le majeur."
    phrase: "Il fait monter le majeur."
---

## Définition

Un changement **breaking** **casse la compatibilité** : les utilisateurs doivent s'adapter.

## Analogie

Changer la forme des prises électriques.

## En pratique

```bash
git commit -m "feat!: nouvelle API"
git log --grep "BREAKING CHANGE"
```

## Pièges courants

- Le livrer dans une version mineure.
- Ne pas expliquer comment migrer.

## À retenir

- Il fait monter le majeur.
- `!` ou `BREAKING CHANGE` le signale.
