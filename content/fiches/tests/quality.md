---
mot: QUALITY
titre: "Quality"
niveau: 1
voir_aussi: [REVIEW, CHECK, LINTER]
docs:
  - titre: "Glossaire ISTQB"
    url: https://glossary.istqb.org/
defis:
  - affirmation: "Tests, revues et analyse statique se complètent."
    reponse: vrai
    explication: "Chacun trouve des problèmes différents."
    phrase: "Tests, revues et analyse statique se complètent."
  - affirmation: "Des tests au vert prouvent l'absence totale de bugs."
    reponse: faux
    explication: "Ils montrent seulement que les cas testés passent."
    phrase: "Penser que des tests au vert prouvent l'absence de bugs."
---

## Définition

La quality, ou qualité, est **le degré auquel un logiciel répond aux attentes** : justesse, fiabilité, facilité à évoluer. Elle se construit tout au long du projet, pas seulement à la fin.

## Analogie

Une maison solide vient d'un bon chantier, pas d'une inspection le jour de la remise des clés.

## En pratique

```bash
npx eslint .   # analyse statique : erreurs et style
npx jest       # tests : comportement attendu
```

## Pièges courants

- Croire que la qualité est seulement l'affaire des testeurs.
- Penser que des tests au vert prouvent l'absence de bugs.

## À retenir

- Toute l'équipe en est responsable.
- Tests, revues et analyse statique se complètent.
