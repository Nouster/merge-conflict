---
mot: "SYNC"
titre: "Synchroniser un fork"
niveau: 2
voir_aussi: [FORK, REFS]
docs:
  - titre: "Documentation GitHub – Synchroniser un fork"
    url: https://cli.github.com/manual/gh_repo_sync
defis:
  - affirmation: "Un fork suit l'original tout seul."
    reponse: faux
    explication: "Il faut le synchroniser."
    phrase: "Forcer la synchronisation sans voir ce qu'on écrase."
  - affirmation: "Le bouton « Sync fork » fait la même chose."
    reponse: vrai
    explication: "`gh repo sync` met à jour."
    phrase: "`gh repo sync` met à jour."
---

## Définition

**Sync** **met à jour** un fork ou une branche depuis sa source.

## Analogie

Remettre sa montre à l'heure.

## En pratique

```bash
gh repo sync ada/projet
```

## Pièges courants

- Forcer la synchronisation sans voir ce qu'on écrase.
- Travailler des semaines sur un fork en retard.

## À retenir

- `gh repo sync` met à jour.
- Sans avance rapide, elle échoue.
