---
mot: ORCHESTRER
titre: Orchestrer
niveau: 2
voir_aussi: [FACADE, SOUSSYSTEME, SAGA]
docs:
  - titre: Refactoring.Guru – Façade
    url: https://refactoring.guru/fr/design-patterns/facade
defis:
  - affirmation: "Une façade qui orchestre doit contenir les règles métier."
    reponse: faux
    explication: "Elle appelle les bonnes classes dans le bon ordre ; les règles restent dans ces classes."
    phrase: "Mettre les règles métier dans l'orchestrateur : il doit seulement appeler dans l'ordre."
  - affirmation: "Orchestrer, c'est appeler plusieurs objets dans le bon ordre."
    reponse: vrai
    explication: "Comme un chef d'orchestre donne les départs."
    phrase: "Orchestrer, c'est appeler plusieurs objets dans le bon ordre."
---

## Définition

**Orchestrer**, c'est **appeler plusieurs objets dans le bon ordre** pour accomplir une tâche. Une façade orchestre son sous-système ; entre microservices, un orchestrateur pilote les étapes d'une saga.

## Analogie

Le chef d'orchestre : il ne joue d'aucun instrument, il donne les départs.

## En Java

```java
class Stock { void reserver(String produit) {} }
class Paiement { void debiter(double montant) {} }
class Expedition { void envoyer(String produit) {} }

class ServiceCommande {   // orchestre trois objets, dans l'ordre
    void commander(String produit, double prix) {
        new Stock().reserver(produit);
        new Paiement().debiter(prix);
        new Expedition().envoyer(produit);
    }
}
```

## Pièges courants

- Mettre les règles métier dans l'orchestrateur : il doit seulement appeler dans l'ordre.
- Oublier ce qui se passe si une étape échoue au milieu.

## À retenir

- Orchestrer, c'est appeler plusieurs objets dans le bon ordre.
- Une façade orchestre son sous-système.
