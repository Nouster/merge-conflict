---
mot: PERIOD
titre: "Period"
niveau: 2
voir_aussi: [DATE, DELTA, FUTURE]
docs:
  - titre: "Javadoc – Period"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/Period.html
defis:
  - affirmation: "Des dates fixes rendent un test reproductible."
    reponse: vrai
    explication: "Il ne dépend plus du jour d'exécution."
    phrase: "Fixer les dates de test."
  - affirmation: "Ajouter une `Period` d'un mois ajoute toujours 30 jours."
    reponse: faux
    explication: "La longueur dépend du mois de départ."
    phrase: "Croire qu'un mois ajouté fait toujours 30 jours."
---

## Définition

Une **`Period`** est un écart exprimé **en années, mois et jours du calendrier**. `Duration`, elle, mesure un temps en secondes et nanosecondes.

## Analogie

Dire « dans un mois » plutôt que « dans 720 heures » : on suit le calendrier, pas le chronomètre.

## En Java

```java
import java.time.LocalDate;
import java.time.Period;

class Echeance {
    public static void main(String[] args) {
        LocalDate debut = LocalDate.of(2024, 1, 31);
        System.out.println(debut.plus(Period.ofMonths(1))); // 2024-02-29
    }
}
```

## Pièges courants

- Croire qu'un mois ajouté fait toujours 30 jours.
- Utiliser la date du jour dans un test : le résultat change avec le temps.

## À retenir

- `Period` : calendrier ; `Duration` : temps écoulé.
- Fixer les dates de test.
