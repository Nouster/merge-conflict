---
mot: FITNESS
titre: "Fonction de fitness"
niveau: 3
voir_aussi: [ARCHITECTURE, METRIC, THRESHOLD, BUDGET]
docs:
  - titre: "ArchUnit – User Guide"
    url: https://www.archunit.org/userguide/html/000_Index.html
defis:
  - affirmation: "Une fitness function peut porter sur la performance."
    reponse: vrai
    explication: "Elle ne se limite pas à la structure."
    phrase: "Elle peut porter sur la structure, la performance ou la sécurité."
  - affirmation: "Une règle d'architecture protège même sans être exécutée."
    reponse: faux
    explication: "Sans exécution, rien n'est vérifié."
    phrase: "Écrire la règle sans jamais la lancer en intégration : elle ne protège rien."
---

## Définition

Une fitness function est **un contrôle automatique qui mesure si le système respecte une qualité voulue**, comme une règle de dépendances ou un temps de réponse. Lancée à chaque build, elle empêche l'architecture de se dégrader en silence.

## Analogie

La visite technique d'une voiture : des critères mesurables, vérifiés régulièrement.

## En pratique

```javascript
import { statSync } from 'node:fs';

// fitness function : le paquet livré reste sous 200 Ko
test('budget de taille', () => {
  const { size } = statSync('dist/app.js');
  expect(size).toBeLessThan(200 * 1024);
});
```

## Pièges courants

- Écrire la règle sans jamais la lancer en intégration : elle ne protège rien.
- Choisir un seuil si large qu'il ne peut jamais échouer.

## À retenir

- Elle rend une qualité mesurable et vérifiée.
- Elle peut porter sur la structure, la performance ou la sécurité.
