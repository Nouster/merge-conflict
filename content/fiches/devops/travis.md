---
mot: TRAVIS
titre: Travis CI
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Travis CI
  url: https://docs.travis-ci.com/
defis:
- affirmation: Travis CI se configure avec un fichier .travis.yml dans le dépôt.
  reponse: vrai
  explication: La configuration vit dans le dépôt.
  phrase: La configuration vit dans le dépôt
- affirmation: Travis CI se configure avec un fichier travis.yml sans point initial.
  reponse: faux
  explication: Il commence par un point.
  phrase: 'Nommer le fichier travis.yml : il commence par un point.'
---

## Définition

Travis CI est un **service d'intégration continue hébergé**. Il lit la configuration dans le dépôt et lance les tests à chaque push.

## Analogie

Un correcteur automatique qui relit chaque copie dès qu'elle est rendue.

## En pratique

```yaml
# .travis.yml
language: node_js
node_js:
  - "20"
script:
  - npm test   # échec = build rouge
```

## Pièges courants

- Nommer le fichier travis.yml : il commence par un point.
- Écrire un secret en clair dans le fichier : il faut le chiffrer ou le mettre dans les réglages.

## À retenir

- La configuration vit dans le dépôt
- Les secrets restent chiffrés
