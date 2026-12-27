---
mot: UNUSED
titre: "Préparation inutilisée"
niveau: 2
voir_aussi: [STUB, STRICT, LINT, WARNING]
docs:
  - titre: "Javadoc – Mockito"
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "Une préparation jamais appelée peut révéler une erreur de scénario."
    reponse: vrai
    explication: "Le code n'a pas pris le chemin prévu."
    phrase: "Une préparation non appelée cache souvent une erreur de scénario."
  - affirmation: "Il est conseillé de masquer l'avertissement sans chercher sa cause."
    reponse: faux
    explication: "Il faut d'abord comprendre pourquoi rien n'est appelé."
    phrase: "Faire taire l'avertissement au lieu de se demander pourquoi la réponse n'est pas appelée."
---

## Définition

Un élément `unused` est **déclaré ou préparé mais jamais sollicité** : variable, import ou réponse programmée. En test, il signale du code mort ou un scénario qui ne passe pas par où on croit.

## Analogie

Dresser la table pour six quand quatre convives viennent : rien ne casse, mais quelque chose a été mal compris.

## En pratique

```javascript
import { test, expect, jest } from '@jest/globals';

test('lit le prix', () => {
  const api = {
    prix: jest.fn().mockReturnValue(10),
    stock: jest.fn().mockReturnValue(5), // jamais appelé : à supprimer
  };

  expect(api.prix()).toBe(10);
  expect(api.stock).not.toHaveBeenCalled();
});
```

## Pièges courants

- Faire taire l'avertissement au lieu de se demander pourquoi la réponse n'est pas appelée.
- Préparer toutes les réponses dans un `@BeforeEach` commun, même celles que peu de tests utilisent.

## À retenir

- Une préparation non appelée cache souvent une erreur de scénario.
- Supprimer plutôt que masquer.
