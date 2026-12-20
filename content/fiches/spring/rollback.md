---
mot: ROLLBACK
titre: Rollback
niveau: 3
voir_aussi: [TRANSACTION, ISOLATION, CASCADE]
docs:
  - titre: Spring Framework – Rolling Back a Declarative Transaction
    url: https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html
defis:
  - affirmation: "Une exception vérifiée annule toujours la transaction."
    reponse: faux
    explication: "Par défaut, seules les exceptions non vérifiées l'annulent."
    phrase: "Attraper l'exception dans la méthode : la transaction est validée malgré l'erreur."
  - affirmation: "Une exception attrapée dans la méthode n'annule pas la transaction."
    reponse: vrai
    explication: "Elle réussit comme si de rien n'était."
    phrase: "Une exception avalée ne l'annule pas."
---

## Définition

Le **rollback** est **l'annulation de tous les changements d'une transaction**. Par défaut, Spring le déclenche sur une `RuntimeException`, pas sur une exception vérifiée : on le demande avec `rollbackFor`.

## Analogie

Une gomme qui efface tout le brouillon, pas seulement la dernière ligne.

## En Java

```java
@Transactional(rollbackFor = IOException.class)      // par défaut, une IOException ne l'annule pas
void importe() throws IOException { }
```

## Pièges courants

- Attraper l'exception dans la méthode : la transaction est validée malgré l'erreur.
- Compter sur le rollback pour une exception vérifiée sans `rollbackFor`.

## À retenir

- `RuntimeException` : rollback ; vérifiée : non.
- Une exception avalée ne l'annule pas.
