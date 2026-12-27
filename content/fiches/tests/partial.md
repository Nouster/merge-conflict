---
mot: PARTIAL
titre: Mock partiel
niveau: 2
voir_aussi: [MOCK, FAKE, STUB, MOCKITO]
docs:
  - titre: Javadoc – Mockito
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "Un mock partiel garde le vrai code, sauf les méthodes remplacées."
    reponse: vrai
    explication: "C'est la différence avec un mock complet."
    phrase: "Un mock partiel garde le vrai code, sauf les méthodes remplacées."
  - affirmation: "`when(spy.methode())` n'exécute jamais la vraie méthode."
    reponse: faux
    explication: "L'appel dans `when` exécute le code réel de l'espion."
    phrase: "Utiliser `when(spy.methode())` : la vraie méthode s'exécute pendant la préparation."
---

## Définition

Un **mock partiel** **garde le comportement réel d'un objet, sauf pour les méthodes qu'on remplace**. Avec Mockito, on l'obtient avec `spy`. Il dépanne sur du code ancien, mais signale souvent une classe trop chargée.

## Analogie

Une doublure de cinéma qui ne remplace l'acteur que pour la cascade.

## En Java

```java
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.spy;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
class Tarif {
    int taux() { return 20; }
    int ttc(int ht) { return ht + ht * taux() / 100; }
}
class TarifTest {
    @Test void appliqueUnTauxSimule() {
        Tarif tarif = spy(new Tarif());
        doReturn(10).when(tarif).taux(); // seule cette méthode est remplacée
        Assertions.assertEquals(110, tarif.ttc(100));
    }
}
```

## Pièges courants

- Utiliser `when(spy.methode())` : la vraie méthode s'exécute pendant la préparation.
- En abuser au lieu de séparer les responsabilités de la classe.

## À retenir

- Un mock partiel garde le vrai code, sauf les méthodes remplacées.
- Sur un espion, préférer `doReturn(...).when(...)`.
