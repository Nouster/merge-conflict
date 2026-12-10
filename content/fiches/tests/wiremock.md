---
mot: WIREMOCK
titre: WireMock
niveau: 3
voir_aussi: [RESEAU, STUB, MOCK]
docs:
  - titre: WireMock – Documentation
    url: https://wiremock.org/docs/
defis:
  - affirmation: "WireMock remplace les classes Java de l'application par des mocks."
    reponse: faux
    explication: "Il simule un serveur HTTP, hors de l'application."
    phrase: "WireMock simule un serveur HTTP, hors de l'application."
  - affirmation: "WireMock peut simuler une API lente ou en erreur 500."
    reponse: vrai
    explication: "Pour tester la réaction du code."
    phrase: "WireMock peut simuler une API lente ou en erreur."
---

## Définition

**WireMock** est un **faux serveur HTTP** : on lui dit quoi répondre à quelle requête. L'application l'appelle comme une vraie API. Il permet de tester aussi les **pannes** : réponse lente, erreur 500, JSON cassé.

## Analogie

Un comédien qui joue le client au téléphone, avec ses répliques préparées.

## En pratique

```bash
# WireMock en autonome, puis une réponse programmée par son API d'administration
java -jar wiremock-standalone.jar --port 8089 &
curl -X POST http://localhost:8089/__admin/mappings \
  -d '{"request":{"url":"/meteo"},"response":{"status":200,"body":"{\"temperature\":12}"}}'
```

## Pièges courants

- Simuler seulement les réponses réussies : les pannes restent non testées.
- Laisser le faux serveur dériver de la vraie API : les tests passent, la prod casse.

## À retenir

- WireMock simule un serveur HTTP, hors de l'application.
- WireMock peut simuler une API lente ou en erreur.
