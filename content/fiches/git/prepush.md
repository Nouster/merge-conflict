---
mot: "PREPUSH"
titre: "Hook pre-push"
niveau: 3
voir_aussi: [PRERECEIVE, PIN]
docs:
  - titre: "Documentation Git – Hook pre-push"
    url: https://git-scm.com/docs/githooks
defis:
  - affirmation: "`pre-push` s'exécute sur le serveur."
    reponse: faux
    explication: "Sur ta machine."
    phrase: "Y mettre des tests très longs."
  - affirmation: "La CI doit revérifier."
    reponse: vrai
    explication: "Un code non nul bloque le push."
    phrase: "Un code non nul bloque le push."
---

## Définition

Le hook **pre-push** **s'exécute avant l'envoi** et peut l'annuler.

## Analogie

Le dernier contrôle avant le départ.

## En pratique

```bash
ls .git/hooks
git push --no-verify
```

## Pièges courants

- Y mettre des tests très longs.
- Le croire impossible à contourner.

## À retenir

- Un code non nul bloque le push.
- `--no-verify` le saute.
