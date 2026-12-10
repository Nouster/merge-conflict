---
mot: SAGA
titre: Saga
niveau: 3
voir_aussi: [MICROSERVICE, ORCHESTRER, BUS]
docs:
  - titre: Microservices.io – Saga
    url: https://microservices.io/patterns/data/saga.html
defis:
  - affirmation: "Une saga annule ses étapes avec un rollback de base de données."
    reponse: faux
    explication: "Chaque service a sa base : on lance des actions de compensation."
    phrase: "Une saga compense les étapes déjà faites si une suivante échoue."
  - affirmation: "Une saga peut être orchestrée ou chorégraphiée."
    reponse: vrai
    explication: "Un chef d'orchestre, ou des services qui réagissent aux événements."
    phrase: "Une saga peut être orchestrée ou chorégraphiée."
---

## Définition

Une **saga** remplace une transaction quand les données sont **réparties entre services** : une suite de **transactions locales**, chacune avec une **compensation** (rembourser, libérer le stock) jouée si une étape suivante échoue.

## Analogie

Réserver un voyage : vol, hôtel, voiture. Si la voiture est introuvable, on annule l'hôtel puis le vol.

## En Java

```java
class SagaCommande {
    void executer() {
        reserverStock();
        try {
            debiterCarte();
        } catch (RuntimeException e) {
            libererStock();            // compensation de l'étape déjà faite
            throw e;
        }
    }
    void reserverStock() { System.out.println("stock réservé"); }
    void debiterCarte() { throw new RuntimeException("carte refusée"); }
    void libererStock() { System.out.println("stock libéré"); }
}
```

## Pièges courants

- Croire qu'une saga fait un rollback : chaque service a sa base, on compense.
- Oublier d'écrire la compensation d'une étape.

## À retenir

- Une saga compense les étapes déjà faites si une suivante échoue.
- Une saga peut être orchestrée ou chorégraphiée.
