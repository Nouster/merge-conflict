---
mot: EXIT
titre: "Sortie du programme"
niveau: 1
voir_aussi: [STATUS, FAIL, STOP, CLI]
docs:
  - titre: "Node.js – process.exit"
    url: https://nodejs.org/api/process.html#processexitcode
defis:
  - affirmation: "Un code de sortie 0 signifie que tout va bien."
    reponse: vrai
    explication: "C'est la convention."
    phrase: "Le code de sortie 0 signifie succès."
  - affirmation: "Appeler `System.exit` dans le code testé est sans effet sur les tests."
    reponse: faux
    explication: "La machine virtuelle peut s'arrêter."
    phrase: "Appeler `System.exit` dans le code testé : cela peut arrêter la machine virtuelle des tests."
---

## Définition

Sortir (**exit**) termine le programme avec **un code de sortie**. Par convention, 0 signifie que tout va bien et une autre valeur signale un échec, ce que lit l'intégration continue.

## Analogie

En quittant l'atelier, on laisse un voyant vert ou rouge.

## En pratique

```javascript
const echecs = 2;
if (echecs > 0) {
  process.exitCode = 1; // échec signalé à la sortie
}
```

## Pièges courants

- Appeler `System.exit` dans le code testé : cela peut arrêter la machine virtuelle des tests.
- Renvoyer 0 alors que des tests ont échoué.

## À retenir

- Le code de sortie 0 signifie succès.
- Une valeur différente de 0 signale un échec.
