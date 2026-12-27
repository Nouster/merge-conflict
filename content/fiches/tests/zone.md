---
mot: ZONE
titre: "Fuseau horaire"
niveau: 3
voir_aussi: [TIMEZONE, LOCALE, DATE, FREEZE]
docs:
  - titre: "Javadoc – ZoneId"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/ZoneId.html
defis:
  - affirmation: "Un même instant peut correspondre à deux dates selon la zone."
    reponse: vrai
    explication: "Autour de minuit, le jour change."
    phrase: "Un même instant peut tomber deux jours différents selon la zone."
  - affirmation: "Le décalage +01:00 décrit Paris toute l'année."
    reponse: faux
    explication: "Paris passe à +02:00 en été."
    phrase: "Utiliser un décalage fixe comme +01:00 pour une ville qui change d'heure."
---

## Définition

Une zone est **un ensemble de règles de décalage horaire, heure d'été comprise**. Un test qui lit la zone par défaut peut réussir sur un poste et échouer en intégration.

## Analogie

Fixer un rendez-vous à 9 h sans dire dans quelle ville.

## En Java

```java
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;

class Echeance {
    static LocalDate jour() {
        Instant minuit = Instant.parse("2026-03-01T23:30:00Z");
        // la zone est explicite, pas celle de la machine
        Clock horloge = Clock.fixed(minuit, ZoneId.of("Europe/Paris"));
        return LocalDate.now(horloge); // 2026-03-02
    }
}
```

## Pièges courants

- Laisser le code appeler `ZoneId.systemDefault()` sans pouvoir le remplacer dans le test.
- Utiliser un décalage fixe comme +01:00 pour une ville qui change d'heure.

## À retenir

- Injecter un `Clock` qui porte la zone.
- Un même instant peut tomber deux jours différents selon la zone.
