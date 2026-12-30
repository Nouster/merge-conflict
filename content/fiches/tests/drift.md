---
mot: DRIFT
titre: "Drift (dérive)"
niveau: 2
voir_aussi: [MOCK, STUB, SKEW, STABLE]
docs:
  - titre: "Pact Docs"
    url: https://docs.pact.io/
defis:
  - affirmation: "Un test basé sur une doublure périmée peut rester vert."
    reponse: vrai
    explication: "La doublure ne suit pas l'API réelle."
    phrase: "Une doublure peut vieillir sans que le test échoue."
  - affirmation: "Une suite verte prouve que les doublures sont à jour."
    reponse: faux
    explication: "Elle prouve seulement que le code s'accorde avec les doublures."
    phrase: "Croire qu'une suite verte prouve que les doublures sont à jour."
---

## Définition

Le **drift** est la **dérive progressive** entre deux choses censées rester identiques : un stub et la vraie API, un schéma de test et celui de production. Les tests restent verts alors que la réalité a changé.

## Analogie

Une vieille carte routière : elle était juste le jour de l'impression, mais les routes ont bougé depuis.

## En pratique

```javascript
// le stub date d'avant le renommage du champ
const stub = { nom: 'Ada' };
// la vraie API répond désormais avec « name »
const reel = { name: 'Ada' };
const ecart = Object.keys(stub).filter((cle) => !(cle in reel));
console.log(ecart); // ['nom']
```

## Pièges courants

- Croire qu'une suite verte prouve que les doublures sont à jour.
- Modifier le schéma de la base de test à la main, sans migration.

## À retenir

- Une doublure peut vieillir sans que le test échoue.
- Tests de contrat et migrations communes limitent la dérive.
