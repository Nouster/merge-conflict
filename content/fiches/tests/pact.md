---
mot: PACT
titre: Test de contrat avec Pact
niveau: 3
voir_aussi: [CONTRACT, BROKER, ENDPOINT, INTEGRATION]
docs:
  - titre: Pact – Documentation
    url: https://docs.pact.io/
defis:
  - affirmation: "Avec Pact, le consommateur écrit le contrat et le fournisseur le vérifie."
    reponse: vrai
    explication: "C'est le principe piloté par le consommateur."
    phrase: "Le consommateur écrit le contrat, le fournisseur le vérifie."
  - affirmation: "Publier un contrat suffit, même sans vérification côté fournisseur."
    reponse: faux
    explication: "Sans vérification, rien n'est garanti."
    phrase: "Publier le contrat sans jamais le vérifier côté fournisseur."
---

## Définition

Pact vérifie **qu'un consommateur et un fournisseur d'API s'entendent, sans les déployer ensemble**. Le test consommateur écrit un contrat, que le fournisseur rejoue ensuite.

## Analogie

Deux partenaires signent un cahier des charges et chacun vérifie de son côté qu'il le respecte.

## En pratique

```javascript
const { PactV3, MatchersV3 } = require('@pact-foundation/pact');

const provider = new PactV3({ consumer: 'web', provider: 'api' });

test('lit un client', () => {
  provider
    .uponReceiving('un client existant')
    .withRequest({ method: 'GET', path: '/clients/1' })
    .willRespondWith({ status: 200, body: { nom: MatchersV3.like('Ada') } });

  return provider.executeTest(async (mock) => {
    const reponse = await fetch(`${mock.url}/clients/1`);
    expect(reponse.status).toBe(200);
  });
});
```

## Pièges courants

- Figer des valeurs exactes dans le contrat au lieu de vérifier les types.
- Publier le contrat sans jamais le vérifier côté fournisseur.

## À retenir

- Le consommateur écrit le contrat, le fournisseur le vérifie.
- Le broker partage les contrats et les résultats.
