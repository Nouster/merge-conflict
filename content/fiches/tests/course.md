---
mot: COURSE
titre: Condition de course
niveau: 3
voir_aussi: [PARALLELE, FLAKY, REPRODUCTIBLE]
docs:
  - titre: Wikipédia – Situation de compétition
    url: https://fr.wikipedia.org/wiki/Situation_de_comp%C3%A9tition
defis:
  - affirmation: "Une condition de course se reproduit à chaque exécution."
    reponse: faux
    explication: "Elle dépend du hasard de l'ordonnancement."
    phrase: "Une condition de course dépend du hasard de l'ordonnancement."
  - affirmation: "`count++` sur un champ partagé par deux fils d'exécution peut perdre des incréments."
    reponse: vrai
    explication: "Ce n'est pas une opération atomique."
    phrase: "`count++` sur un champ partagé peut perdre des incréments."
---

## Définition

Une **condition de course** apparaît quand deux fils d'exécution accèdent à la **même donnée** et que le résultat dépend de **qui passe en premier**. Le bug apparaît rarement, au hasard : c'est une cause classique de tests instables.

## Analogie

Deux personnes qui réservent le dernier siège en même temps : le système doit trancher.

## En Java

```java
import java.util.concurrent.atomic.AtomicInteger;

class Compteur {
    int simple;                                    // simple++ n'est pas atomique : des incréments se perdent
    final AtomicInteger sur = new AtomicInteger(); // incrementAndGet() est atomique

    void incrementer() {
        simple++;
        sur.incrementAndGet();
    }
}
```

## Pièges courants

- Croire qu'un test de concurrence vert une fois prouve l'absence de course.
- Ajouter un `sleep` pour « laisser le temps » : la course reste.

## À retenir

- Une condition de course dépend du hasard de l'ordonnancement.
- `count++` sur un champ partagé peut perdre des incréments.
