---
mot: FAILED
titre: "BatchStatus.FAILED"
niveau: 3
voir_aussi: ["REJECT", "BULK"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Un job Spring Batch en erreur peut être relancé."
    reponse: vrai
    explication: "Le redémarrage reprend là où il s'était arrêté."
    phrase: "Erreur non gérée"
  - affirmation: "Un job en statut FAILED ne peut jamais être relancé."
    reponse: faux
    explication: "Spring Batch sait le relancer."
    phrase: "Relancer avec d'autres paramètres : Spring Batch crée une nouvelle instance au lieu de reprendre."
---

## Définition

Statut d'un job **Spring Batch** qui a rencontré une **erreur** non gérée.

## Analogie

Comme un train qui s'arrête en gare avec un message d'incident.

## En Java

```java
void demo(JobExecution exec) {
    boolean echec = exec.getStatus() == BatchStatus.FAILED;
}
```

## Pièges courants

- Croire que le job est effacé : son historique reste en base.
- Relancer avec d'autres paramètres : Spring Batch crée une nouvelle instance au lieu de reprendre.

## À retenir

- Erreur non gérée
- Relançable avec ses paramètres
