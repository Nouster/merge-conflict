---
mot: FUSEAU
titre: Fuseau horaire
niveau: 3
voir_aussi: [CLOCK, LOCALE, FLAKY]
docs:
  - titre: Documentation Java – ZoneId
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/ZoneId.html
defis:
  - affirmation: "Un test qui passe à Paris passe aussi sur un serveur réglé en UTC."
    reponse: faux
    explication: "La date peut changer selon le fuseau."
    phrase: "La date peut changer selon le fuseau horaire."
  - affirmation: "`Instant` représente un moment sans fuseau horaire."
    reponse: vrai
    explication: "Il ne change pas selon la machine."
    phrase: "`Instant` représente un moment sans fuseau."
---

## Définition

Le **fuseau horaire** de la machine change la **date** et l'**heure** affichées : 23 h 30 à Paris est déjà le lendemain à Tokyo. Un test qui dépend du fuseau par défaut peut passer en local et échouer sur la CI, souvent réglée en **UTC**.

## Analogie

Appeler un ami à l'étranger : « ce soir » ne veut pas dire la même heure des deux côtés.

## En Java

```java
import java.time.*;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class DateTest {
    @Test
    void memeInstantDeuxDates() {
        Instant i = Instant.parse("2025-03-01T23:30:00Z");
        assertEquals(LocalDate.of(2025, 3, 1), LocalDate.ofInstant(i, ZoneOffset.UTC));
        assertEquals(LocalDate.of(2025, 3, 2), LocalDate.ofInstant(i, ZoneId.of("Asia/Tokyo")));   // déjà le lendemain
    }
}
```

## Pièges courants

- Utiliser le fuseau par défaut de la machine dans le code testé.
- Écrire un test qui ne passe qu'à une certaine heure de la journée.

## À retenir

- La date peut changer selon le fuseau horaire.
- `Instant` représente un moment sans fuseau.
