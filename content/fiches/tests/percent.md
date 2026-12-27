---
mot: PERCENT
titre: "Percent (pourcentage)"
niveau: 1
voir_aussi: [COVERAGE, COUNT, REPORT]
docs:
  - titre: "Jest – coverageThreshold"
    url: https://jestjs.io/docs/configuration
defis:
  - affirmation: "Une couverture sous le seuil fait échouer Jest."
    reponse: vrai
    explication: "La commande se termine en échec."
    phrase: "Une couverture sous le seuil fait échouer Jest."
  - affirmation: "Une couverture de 100 % prouve qu'il n'y a aucun bug."
    reponse: faux
    explication: "Exécuter n'est pas vérifier."
    phrase: "Prendre 100 % de couverture pour la preuve qu'il n'y a aucun bug."
---

## Définition

**Percent** signifie « pour cent » : une **part rapportée à 100**. Les rapports de couverture l'emploient pour dire quelle part du code les tests ont exécutée.

## Analogie

La jauge d'une batterie : 80 % veut dire huit parts sur dix.

## En pratique

```javascript
// jest.config.js
module.exports = {
  collectCoverage: true,
  coverageThreshold: {
    global: { lines: 80 }, // au moins 80 % des lignes
  },
};
```

## Pièges courants

- Prendre 100 % de couverture pour la preuve qu'il n'y a aucun bug.
- Comparer deux pourcentages sans regarder la taille du code mesuré.

## À retenir

- 80 % = 80 sur 100.
- Une couverture sous le seuil fait échouer Jest.
