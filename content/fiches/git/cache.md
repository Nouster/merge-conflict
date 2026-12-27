---
mot: "CACHE"
titre: "Cache"
niveau: 3
voir_aussi: [TIMEOUT, PATH]
docs:
  - titre: "Documentation GitHub – Cache"
    url: https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching
defis:
  - affirmation: "Un cache remplace les artefacts de build."
    reponse: faux
    explication: "Il n'est pas garanti."
    phrase: "Y mettre des secrets."
  - affirmation: "`gh cache list` l'inspecte."
    reponse: vrai
    explication: "La clé décide de la réutilisation."
    phrase: "La clé décide de la réutilisation."
---

## Définition

Un **cache** **conserve des données** pour ne pas les recalculer ni les retélécharger.

## Analogie

Le placard à portée de main.

## En pratique

```bash
gh cache list
gh cache delete --all
```

## Pièges courants

- Y mettre des secrets.
- Utiliser une clé qui ne change jamais.

## À retenir

- La clé décide de la réutilisation.
- Un cache peut être perdu sans dommage.
