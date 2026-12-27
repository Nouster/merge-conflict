---
mot: "ASSERT"
titre: "Assertion"
niveau: 2
voir_aussi: [NEXT, COUNT]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw
defis:
  - reponse: vrai
    affirmation: "Node.js fournit le module intégré node:assert pour écrire des assertions."
    explication: "node:assert vérifie une condition et lève une erreur si elle échoue."
    phrase: "Node.js fournit le module intégré node:assert pour écrire des assertions."
  - reponse: faux
    affirmation: "Une assertion réussie corrige automatiquement le code testé."
    explication: "Une assertion ne corrige rien : elle constate seulement si la condition tient."
    phrase: "Ne pas confondre assertion et exception : l'assertion échoue quand une condition est fausse, une exception peut venir de n'importe quel code."
---

## Définition

Une **assertion** vérifie une condition pendant un test et fait échouer celui-ci si elle est fausse. Dans un test d'API, on affirme par exemple que le statut vaut 200 et que le corps contient un champ attendu.

## Analogie

C'est le contrôle qualité en sortie d'usine : la pièce passe seulement si la mesure est juste.

## En pratique

```javascript
import assert from "node:assert";
assert.strictEqual(200, 200);
console.log("ok");
```

## Pièges courants

- Ne pas confondre assertion et exception : l'assertion échoue quand une condition est fausse, une exception peut venir de n'importe quel code.
- Une assertion trop vague, comme vérifier seulement que la réponse existe, laisse passer des bugs.

## À retenir

- Une assertion fait échouer le test quand sa condition est fausse.
- Node.js fournit le module intégré node:assert pour écrire des assertions.
