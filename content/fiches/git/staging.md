---
mot: "STAGING"
titre: "Préproduction"
niveau: 1
voir_aussi: [DEPLOYMENT]
docs:
  - titre: "Documentation GitHub – Préproduction"
    url: https://docs.github.com/en/actions/get-started/understand-github-actions
defis:
  - affirmation: "La staging est ce que voient les clients."
    reponse: faux
    explication: "C'est la production qu'ils voient."
    phrase: "Tester sur la production."
  - affirmation: "Un environnement GitHub peut la représenter."
    reponse: vrai
    explication: "La préproduction imite la production."
    phrase: "La préproduction imite la production."
---

## Définition

La **staging** est un environnement **qui imite la production** pour vérifier avant de publier.

## Analogie

La répétition générale avant la première.

## En pratique

```bash
gh workflow run deploy.yml -f env=staging
```

## Pièges courants

- Tester sur la production.
- Laisser la préproduction trop différente.

## À retenir

- La préproduction imite la production.
- On y teste avant de publier.
