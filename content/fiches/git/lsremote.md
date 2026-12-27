---
mot: "LSREMOTE"
titre: "git ls-remote"
niveau: 3
voir_aussi: [HAVE, SYMREF]
docs:
  - titre: "Documentation Git – git ls-remote"
    url: https://git-scm.com/docs/git-ls-remote
defis:
  - affirmation: "`ls-remote` crée les branches de suivi."
    reponse: faux
    explication: "C'est `fetch`."
    phrase: "Croire qu'il met à jour le dépôt local."
  - affirmation: "`--symref` montre la branche par défaut."
    reponse: vrai
    explication: "Rien n'est téléchargé."
    phrase: "Rien n'est téléchargé."
---

## Définition

**`git ls-remote`** **liste les références d'un serveur** sans cloner.

## Analogie

Lire la carte avant d'entrer.

## En pratique

```bash
git ls-remote --tags origin
```

## Pièges courants

- Croire qu'il met à jour le dépôt local.
- Scraper une page web à sa place.

## À retenir

- Rien n'est téléchargé.
- Il marche sans dépôt local avec une URL.
