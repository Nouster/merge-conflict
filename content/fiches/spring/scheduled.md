---
mot: SCHEDULED
titre: "@Scheduled"
niveau: 3
voir_aussi: [ASYNC, EXECUTOR, EVENT]
docs:
  - titre: Spring Framework – The @Scheduled annotation
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html#scheduling-annotation-support-scheduled
defis:
  - affirmation: "`@Scheduled` s'exécute sans rien activer d'autre."
    reponse: faux
    explication: "Elle exige `@EnableScheduling`."
    phrase: "Lancer l'application sur trois serveurs : la tâche s'exécute trois fois."
  - affirmation: "Avec plusieurs instances de l'application, chacune exécute la tâche planifiée."
    reponse: vrai
    explication: "Il faut un verrou pour n'en garder qu'une."
    phrase: "Une tâche par instance : verrouiller si besoin."
---

## Définition

**`@Scheduled`** **rejoue une méthode à intervalle fixe** ou selon une expression cron : `@Scheduled(fixedRate = 5000)` l'appelle toutes les 5 secondes. Elle exige `@EnableScheduling`.

## Analogie

Un réveil qui sonne toutes les heures sans que personne le remette.

## En Java

```java
@Component
class Nettoyage {
    @Scheduled(cron = "0 0 3 * * *")       // tous les jours à 3 h
    void purge() { }
}
```

## Pièges courants

- Lancer l'application sur trois serveurs : la tâche s'exécute trois fois.
- Oublier que la planification utilise un seul thread par défaut : une tâche longue retarde les autres.

## À retenir

- Intervalle fixe ou cron.
- Une tâche par instance : verrouiller si besoin.
