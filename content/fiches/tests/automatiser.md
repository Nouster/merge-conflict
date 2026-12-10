---
mot: AUTOMATISER
titre: Automatiser les tests
niveau: 1
voir_aussi: [MANUEL, FILET, RAPIDE]
docs:
  - titre: Martin Fowler – Self Testing Code
    url: https://martinfowler.com/bliki/SelfTestingCode.html
defis:
  - affirmation: "Automatiser les tests rend les tests manuels inutiles."
    reponse: faux
    explication: "L'œil humain reste utile pour l'ergonomie et l'exploration."
    phrase: "Les tests manuels restent utiles pour l'ergonomie et l'exploration."
  - affirmation: "Un test automatique se relance à chaque modification, sans effort."
    reponse: vrai
    explication: "C'est son principal intérêt."
    phrase: "Un test automatique se relance à chaque modification."
---

## Définition

**Automatiser** les tests, c'est les écrire **en code** pour qu'une machine les lance : à chaque sauvegarde, à chaque pull request. Ils se répètent sans fatigue ni oubli, contrairement aux vérifications à la main.

## Analogie

Un lave-vaisselle : il refait le même travail chaque soir, sans se lasser.

## En pratique

```bash
# Les tests automatiques tournent à chaque construction du projet
mvn test
# et en CI, à chaque pull request (ex. : GitHub Actions)
```

## Pièges courants

- Croire qu'on peut tout automatiser : l'ergonomie se juge encore à l'œil.
- Automatiser un test instable : il crie au loup et on cesse de l'écouter.

## À retenir

- Un test automatique se relance à chaque modification.
- Les tests manuels restent utiles pour l'ergonomie et l'exploration.
