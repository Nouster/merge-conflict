---
mot: "GOOD"
titre: "Commit « good »"
niveau: 3
voir_aussi: [BAD, EXEC]
docs:
  - titre: "Documentation Git – Commit « good »"
    url: https://git-scm.com/docs/git-bisect
defis:
  - affirmation: "La bissection marche sans commit sain."
    reponse: faux
    explication: "Il en faut un."
    phrase: "Marquer « good » sans avoir testé."
  - affirmation: "`bisect log` garde les réponses."
    reponse: vrai
    explication: "Il borne la recherche."
    phrase: "Il borne la recherche."
---

## Définition

**`good`** désigne un commit **sain** pendant une bissection.

## Analogie

La borne « bien portant ».

## En pratique

```bash
git bisect start
git bisect bad
git bisect good v1.0
```

## Pièges courants

- Marquer « good » sans avoir testé.
- Choisir une borne qui a déjà le défaut.

## À retenir

- Il borne la recherche.
- Plusieurs sont permis.
