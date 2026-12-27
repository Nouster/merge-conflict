---
mot: RUN
titre: "Lancer (run)"
niveau: 1
voir_aussi: [TEST, SUITE, EXIT, REPORT]
docs:
  - titre: "Jest – Setup and Teardown"
    url: https://jestjs.io/docs/setup-teardown
defis:
  - affirmation: "Lancer seulement son nouveau test peut cacher des régressions."
    reponse: vrai
    explication: "Les autres tests ne sont pas vérifiés."
    phrase: "Ne lancer que le test qu'on vient d'écrire et casser les autres."
  - affirmation: "Le code de sortie d'un lancement ne dit rien du verdict."
    reponse: faux
    explication: "Il vaut 0 seulement si tout a réussi."
    phrase: "Le code de sortie dit si tout a réussi."
---

## Définition

Lancer (run) des tests, c'est **les exécuter pour obtenir un verdict**. L'outil lance la suite, puis indique les réussites et les échecs.

## Analogie

Appuyer sur « démarrer » de la machine à laver : le programme prévu se déroule.

## En pratique

```bash
npm test                # lance le script "test" du projet
npx jest panier         # seulement les fichiers « panier »
npx vitest run          # une seule passe, sans surveillance
pytest -q               # sortie courte
```

## Pièges courants

- Ne lancer que le test qu'on vient d'écrire et casser les autres.
- Laisser un mode surveillance dans un script de CI.

## À retenir

- Lancer souvent toute la suite.
- Le code de sortie dit si tout a réussi.
