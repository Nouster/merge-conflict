---
mot: LONDON
titre: "London School (TDD)"
niveau: 2
voir_aussi: [TDD, MOCK, ISOLATE, DESIGN]
docs:
  - titre: "Martin Fowler – Mocks Aren't Stubs"
    url: https://martinfowler.com/articles/mocksArentStubs.html
defis:
  - affirmation: "Des tests isolés ne prouvent pas que les pièces s'assemblent."
    reponse: vrai
    explication: "Il faut aussi des tests d'intégration."
    phrase: "Oublier les tests d'intégration : des doublures d'accord entre elles ne prouvent pas que tout s'assemble."
  - affirmation: "La London School préfère vérifier l'état avec de vrais objets."
    reponse: faux
    explication: "C'est le style de Detroit."
    phrase: "London : interactions et doublures."
---

## Définition

La London School est un style de TDD qui **remplace les collaborateurs par des mocks et vérifie les interactions**. La conception avance de l'extérieur vers l'intérieur, contrairement au style classique, ou de Detroit.

## Analogie

Répéter une pièce avec des doublures pour les autres rôles, avant de réunir toute la troupe.

## En pratique

```javascript
import { test, expect, jest } from '@jest/globals';

const inscrire = (nom, courrier) => courrier.envoyer(nom);

test('envoie un courrier de bienvenue', () => {
  const courrier = { envoyer: jest.fn() }; // collaborateur simulé
  inscrire('Ada', courrier);
  expect(courrier.envoyer).toHaveBeenCalledWith('Ada'); // interaction
});
```

## Pièges courants

- Vérifier chaque appel interne et rendre les tests fragiles.
- Oublier les tests d'intégration : des doublures d'accord entre elles ne prouvent pas que tout s'assemble.

## À retenir

- London : interactions et doublures.
- Detroit : état et vrais objets.
