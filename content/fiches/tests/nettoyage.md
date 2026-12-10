---
mot: NETTOYAGE
titre: Nettoyage des données
niveau: 3
voir_aussi: [AFTEREACH, RESIDU, FIXTURE]
docs:
  - titre: Spring Framework – Transactions dans les tests
    url: https://docs.spring.io/spring-framework/reference/testing/testcontext-framework/tx.html
defis:
  - affirmation: "Le nettoyage peut attendre la fin de toute la suite."
    reponse: faux
    explication: "Chaque test doit partir d'un état propre."
    phrase: "Chaque test part d'un état propre."
  - affirmation: "Une transaction annulée à la fin du test efface tout ce qu'il a écrit."
    reponse: vrai
    explication: "Spring le fait avec `@Transactional` sur le test."
    phrase: "Une transaction annulée à la fin du test efface ce qu'il a écrit."
---

## Définition

Le **nettoyage** remet la base (ou les fichiers) **à zéro** entre deux tests, pour qu'aucun ne voie les données d'un autre. On vide les tables, ou on **annule la transaction** à la fin de chaque test.

## Analogie

Débarrasser la table entre deux clients du restaurant.

## En Java

```java
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class DepotTest {
    static final List<String> table = new ArrayList<>();   // la « base » partagée

    @AfterEach
    void nettoyer() { table.clear(); }   // chaque test repart d'une table vide

    @Test
    void ajouter() { table.add("Ada"); assertEquals(1, table.size()); }
}
```

## Pièges courants

- Nettoyer seulement à la fin de la suite : un test voit les données du précédent.
- Compter sur l'ordre d'exécution des tests.

## À retenir

- Chaque test part d'un état propre.
- Une transaction annulée à la fin du test efface ce qu'il a écrit.
