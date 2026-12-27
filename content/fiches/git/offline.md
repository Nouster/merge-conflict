---
mot: "OFFLINE"
titre: "Hors ligne"
niveau: 3
voir_aussi: [CACHE, SCALAR]
docs:
  - titre: "Documentation référence – Hors ligne"
    url: https://docs.npmjs.com/cli/using-npm/config
defis:
  - affirmation: "`git commit` exige une connexion."
    reponse: faux
    explication: "Il est local."
    phrase: "Attendre le réseau pour valider."
  - affirmation: "Un bundle transporte des commits sans réseau."
    reponse: vrai
    explication: "Commit et branches sont locaux."
    phrase: "Commit et branches sont locaux."
---

## Définition

**Offline** : travailler **sans réseau**, ce que Git permet pour presque tout.

## Analogie

Écrire dans son carnet en pleine montagne.

## En pratique

```bash
git log --oneline
npm ci --offline
```

## Pièges courants

- Attendre le réseau pour valider.
- Oublier de pousser une fois reconnecté.

## À retenir

- Commit et branches sont locaux.
- Fetch et push demandent le réseau.
