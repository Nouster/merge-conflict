---
mot: "BAD"
titre: "Commit « bad »"
niveau: 3
voir_aussi: [GOOD, FSCK]
docs:
  - titre: "Documentation Git – Commit « bad »"
    url: https://git-scm.com/docs/git-bisect
defis:
  - affirmation: "`git bisect bad` annule le commit."
    reponse: faux
    explication: "Il le marque seulement."
    phrase: "Marquer au hasard un commit non testable."
  - affirmation: "`bisect run` automatise."
    reponse: vrai
    explication: "Il borne la recherche."
    phrase: "Il borne la recherche."
---

## Définition

**`bad`** désigne un commit **qui présente le défaut** pendant une bissection.

## Analogie

Marquer la borne « malade ».

## En pratique

```bash
git bisect start
git bisect bad
git bisect good v1.0
```

## Pièges courants

- Marquer au hasard un commit non testable.
- Oublier `bisect reset`.

## À retenir

- Il borne la recherche.
- `skip` passe un commit intestable.
