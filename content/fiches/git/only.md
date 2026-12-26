---
mot: "ONLY"
titre: "Clé only"
niveau: 3
voir_aussi: [NEEDS, SOURCE]
docs:
  - titre: "Documentation GitLab – Clé only"
    url: https://docs.gitlab.com/ci/yaml/deprecated_keywords/
defis:
  - affirmation: "`only` est la clé recommandée aujourd'hui."
    reponse: faux
    explication: "C'est `rules`."
    phrase: "Mélanger `only` et `rules` dans un job."
  - affirmation: "Beaucoup de pipelines l'utilisent encore."
    reponse: vrai
    explication: "`only` est ancienne."
    phrase: "`only` est ancienne."
---

## Définition

**`only`** **limitait les jobs** GitLab à certaines branches ; `rules` la remplace.

## Analogie

L'ancien panneau « réservé à ».

## En pratique

```bash
cat .gitlab-ci.yml
```

## Pièges courants

- Mélanger `only` et `rules` dans un job.
- Copier d'anciens exemples.

## À retenir

- `only` est ancienne.
- `rules` est conseillée.
