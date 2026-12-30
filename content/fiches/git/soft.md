---
mot: "SOFT"
titre: "reset --soft"
niveau: 3
voir_aussi: [MIXED, HARD]
docs:
  - titre: "Documentation Git – reset --soft"
    url: https://git-scm.com/docs/git-reset
defis:
  - affirmation: "`reset --soft` vide l'index."
    reponse: faux
    explication: "Il le garde."
    phrase: "L'utiliser sur un commit déjà partagé."
  - affirmation: "Plusieurs commits peuvent n'en faire qu'un."
    reponse: vrai
    explication: "Les changements restent indexés."
    phrase: "Les changements restent indexés."
---

## Définition

**`--soft`** déplace la branche et **laisse index et fichiers** intacts.

## Analogie

Décoller l'étiquette sans vider la boîte.

## En pratique

```bash
git reset --soft HEAD~1
git commit -m "mieux"
```

## Pièges courants

- L'utiliser sur un commit déjà partagé.
- Croire qu'il annule des modifications.

## À retenir

- Les changements restent indexés.
- Idéal pour refaire un commit.
