---
mot: "SERVE"
titre: "Servir un dépôt"
niveau: 3
voir_aussi: [DAEMON, PROXY]
docs:
  - titre: "Documentation Git – Servir un dépôt"
    url: https://git-scm.com/docs/git-http-backend
defis:
  - affirmation: "Un serveur web statique suffit à accepter des push."
    reponse: faux
    explication: "Il faut un service Git."
    phrase: "Exposer un dépôt sans authentification."
  - affirmation: "`http-backend` gère HTTP."
    reponse: vrai
    explication: "`upload-pack` répond aux fetch."
    phrase: "`upload-pack` répond aux fetch."
---

## Définition

**Servir** un dépôt, c'est **répondre aux clones et aux push** côté serveur.

## Analogie

Le guichet qui distribue et reçoit.

## En pratique

```bash
git daemon --export-all
git upload-pack --help
```

## Pièges courants

- Exposer un dépôt sans authentification.
- Servir le dossier de travail par le web.

## À retenir

- `upload-pack` répond aux fetch.
- `receive-pack` reçoit les push.
