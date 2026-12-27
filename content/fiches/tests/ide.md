---
mot: IDE
titre: "IDE"
niveau: 1
voir_aussi: [DEBUG, RUN, BREAKPOINT, LINT]
docs:
  - titre: "IntelliJ IDEA – Lancer des tests"
    url: https://www.jetbrains.com/help/idea/performing-tests.html
defis:
  - affirmation: "Les tests doivent pouvoir tourner sans l'IDE."
    reponse: vrai
    explication: "Le build et la CI les lancent sans interface."
    phrase: "Le build doit passer sans l'IDE."
  - affirmation: "Des tests ne peuvent être lancés que depuis un IDE."
    reponse: faux
    explication: "Maven, Gradle ou npm les lancent aussi."
    phrase: "Croire que les tests ne tournent que dans l'IDE : le build les lance aussi."
---

## Définition

Un IDE est un logiciel qui **réunit éditeur, lancement des tests et débogueur**. On y voit les tests réussis ou ratés à côté du code.

## Analogie

Un établi complet : tous les outils à portée de main au même endroit.

## En pratique

```text
Dans IntelliJ IDEA :
  flèche verte dans la marge  -> lancer le test
  clic dans la marge          -> poser un point d'arrêt
  icône d'insecte             -> lancer en débogage
```

## Pièges courants

- Croire que les tests ne tournent que dans l'IDE : le build les lance aussi.
- Confondre un simple éditeur de texte avec un IDE.

## À retenir

- IDE : éditer, lancer, déboguer.
- Le build doit passer sans l'IDE.
