---
mot: "PORCELAIN"
titre: "Porcelain"
niveau: 3
voir_aussi: [LSTREE, CATFILE]
docs:
  - titre: "Documentation Git – Porcelain"
    url: https://git-scm.com/docs/git-status
defis:
  - affirmation: "La sortie par défaut est garantie stable."
    reponse: faux
    explication: "Seul le format porcelain l'est."
    phrase: "Analyser la sortie normale de `git status`."
  - affirmation: "Les scripts doivent l'utiliser."
    reponse: vrai
    explication: "`--porcelain` est stable."
    phrase: "`--porcelain` est stable."
---

## Définition

**Porcelain** désigne les commandes pour humains, et `--porcelain` une **sortie stable pour scripts**.

## Analogie

La façade en faïence qui cache la plomberie.

## En pratique

```bash
git status --porcelain=v2
```

## Pièges courants

- Analyser la sortie normale de `git status`.
- Croire que le format normal ne change jamais.

## À retenir

- `--porcelain` est stable.
- La plomberie sert de base.
