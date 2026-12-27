---
mot: "BUNDLEURI"
titre: "bundle-uri"
niveau: 3
voir_aussi: [THIN, HAVE]
docs:
  - titre: "Documentation Git – bundle-uri"
    url: https://git-scm.com/docs/git-bundle-uri
defis:
  - affirmation: "bundle-uri remplace le serveur Git."
    reponse: faux
    explication: "Il ne fait que l'amorcer."
    phrase: "Servir un paquet trop ancien."
  - affirmation: "Un CDN peut héberger le paquet."
    reponse: vrai
    explication: "Le clone complète ensuite par fetch."
    phrase: "Le clone complète ensuite par fetch."
---

## Définition

**bundle-uri** fait **démarrer un clone à partir d'un paquet** servi par ailleurs.

## Analogie

Partir d'un kit avant de compléter au détail.

## En pratique

```bash
git clone --bundle-uri=https://exemple.com/repo.bundle url
```

## Pièges courants

- Servir un paquet trop ancien.
- Faire confiance à une source inconnue.

## À retenir

- Le clone complète ensuite par fetch.
- Il soulage le serveur.
