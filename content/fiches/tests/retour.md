---
mot: RETOUR
titre: Boucle de retour (feedback)
niveau: 2
voir_aussi: [TDD, RAPIDE, PETITSPAS]
docs:
  - titre: Martin Fowler – Self Testing Code
    url: https://martinfowler.com/bliki/SelfTestingCode.html
defis:
  - affirmation: "Lancer les tests une fois par jour suffit à avoir un bon retour."
    reponse: faux
    explication: "Plus la boucle est courte, plus l'erreur est facile à retrouver."
    phrase: "Plus la boucle est courte, plus l'erreur est facile à retrouver."
  - affirmation: "Des tests rapides permettent un retour toutes les quelques minutes."
    reponse: vrai
    explication: "On les lance à chaque petit changement."
    phrase: "Des tests rapides donnent un retour toutes les quelques minutes."
---

## Définition

Le **retour** (*feedback*) est l'information sur l'effet d'un changement : ça marche ou pas. Le TDD le rend **très rapide** : on relance les tests toutes les deux minutes, et une erreur se trouve dans les quelques lignes qu'on vient d'écrire.

## Analogie

Le GPS qui recalcule à chaque virage : on corrige tout de suite, pas après 50 km.

## En pratique

```bash
# Relancer seulement les tests de la classe en cours, en quelques secondes
mvn -q test -Dtest=PanierTest
```

## Pièges courants

- Attendre la fin de la journée pour lancer les tests : l'erreur est noyée dans trop de changements.
- Laisser la suite devenir lente : la boucle s'allonge.

## À retenir

- Plus la boucle est courte, plus l'erreur est facile à retrouver.
- Des tests rapides donnent un retour toutes les quelques minutes.
