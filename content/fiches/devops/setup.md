---
mot: SETUP
titre: "Actions setup"
niveau: 1
voir_aussi: [LINUX, SCHEDULE, WINDOWS]
docs:
  - titre: "GitHub Docs – Actions setup"
    url: https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs
defis:
  - affirmation: "Une action setup installe la version demandée d'un outil."
    reponse: vrai
    explication: "Elles gèrent aussi le cache."
    phrase: "Installe la bonne version."
  - affirmation: "Les outils préinstallés d'un runner ne changent jamais."
    reponse: faux
    explication: "Oublier la version rend le build imprévisible."
    phrase: "L'outil déjà présent sur le runner n'est pas figé : sa version change avec l'image."
---

## Définition

Les actions **setup-*** installent un outil à la version voulue sur le runner. Elles gèrent aussi le cache.

## Analogie

Préparer l'établi avant le travail.

## En pratique

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: 22
    cache: npm
```

## Pièges courants

- L'outil déjà présent sur le runner n'est pas figé : sa version change avec l'image.
- Oublier la version rend le build imprévisible.

## À retenir

- Installe la bonne version.
- Cache en option.
