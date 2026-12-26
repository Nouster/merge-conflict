---
mot: "HELPER"
titre: "Credential helper"
niveau: 3
voir_aussi: [NETRC, PROXY]
docs:
  - titre: "Documentation Git – Credential helper"
    url: https://git-scm.com/docs/gitcredentials
defis:
  - affirmation: "`credential.helper store` chiffre le mot de passe."
    reponse: faux
    explication: "Il l'écrit en clair."
    phrase: "Utiliser `store`, qui écrit en clair, sur un poste partagé."
  - affirmation: "`git credential reject` l'efface."
    reponse: vrai
    explication: "`cache` garde en mémoire un temps."
    phrase: "`cache` garde en mémoire un temps."
---

## Définition

Un **helper** **mémorise les identifiants** et les fournit à Git.

## Analogie

Le porte-clés qui tend la bonne clé.

## En pratique

```bash
git config --global credential.helper cache
```

## Pièges courants

- Utiliser `store`, qui écrit en clair, sur un poste partagé.
- Garder un jeton révoqué en mémoire.

## À retenir

- `cache` garde en mémoire un temps.
- Le gestionnaire du système est plus sûr.
