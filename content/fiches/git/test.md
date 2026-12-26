---
mot: "TEST"
titre: "Test"
niveau: 1
voir_aussi: ["LINT", "PIPELINE"]
docs:
  - titre: "Documentation GitHub – Test"
    url: https://docs.github.com/en/actions/get-started/understand-github-actions
defis:
  - affirmation: "Un test corrige le code."
    reponse: faux
    explication: "Il signale seulement l'erreur."
    phrase: "Désactiver un test qui échoue pour passer la CI."
  - affirmation: "On lance les tests avant de fusionner."
    reponse: vrai
    explication: "Un test échoue si le code casse."
    phrase: "Un test échoue si le code casse."
---

## Définition

Un **test** **vérifie automatiquement** qu'un code se comporte comme prévu.

## Analogie

Vérifier que la lampe s'allume après réparation.

## En pratique

```bash
npm test
git bisect run npm test
```

## Pièges courants

- Désactiver un test qui échoue pour passer la CI.
- Ne tester que le cas heureux.

## À retenir

- Un test échoue si le code casse.
- La CI les relance à chaque push.
