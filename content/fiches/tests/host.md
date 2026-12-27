---
mot: HOST
titre: "Hôte d'un service de test"
niveau: 3
voir_aussi: [LOCALHOST, URL, CONTAINERS, DOCKER]
docs:
  - titre: "Testcontainers – Networking"
    url: https://java.testcontainers.org/features/networking/
defis:
  - affirmation: "Dans un même réseau Docker, un conteneur en joint un autre par son alias."
    reponse: vrai
    explication: "Le réseau résout ce nom."
    phrase: "Dans un réseau Docker, les conteneurs se joignent par leur alias."
  - affirmation: "Écrire `localhost` en dur fonctionne sur toutes les machines."
    reponse: faux
    explication: "Docker peut tourner ailleurs."
    phrase: "Écrire `localhost` en dur : le test échoue quand Docker tourne ailleurs."
---

## Définition

L'host est **le nom ou l'adresse de la machine qui offre un service**. Avec des conteneurs, il faut le demander à l'outil plutôt que l'écrire en dur.

## Analogie

Demander le numéro de chambre à la réception au lieu de supposer que c'est le même qu'hier.

## En pratique

```javascript
import { GenericContainer } from 'testcontainers';

test('joint Redis', async () => {
  const redis = await new GenericContainer('redis:7').withExposedPorts(6379).start();
  // hôte et port fournis par Testcontainers
  const url = `redis://${redis.getHost()}:${redis.getMappedPort(6379)}`;
  expect(url).toContain('redis://');
  await redis.stop();
});
```

## Pièges courants

- Écrire `localhost` en dur : le test échoue quand Docker tourne ailleurs.
- Utiliser le port interne du conteneur depuis la machine qui lance les tests.

## À retenir

- `getHost()` et `getMappedPort()` donnent l'adresse réelle.
- Dans un réseau Docker, les conteneurs se joignent par leur alias.
