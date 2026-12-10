---
mot: EQUIVALENCE
titre: Classe d'équivalence
niveau: 2
voir_aussi: [LIMITE, CAS, ENTREE]
docs:
  - titre: ISTQB – Glossaire (partitions d'équivalence)
    url: https://glossary.istqb.org/
defis:
  - affirmation: "Il faut tester toutes les valeurs possibles d'une entrée."
    reponse: faux
    explication: "Une valeur par classe d'équivalence suffit."
    phrase: "Une valeur par classe d'équivalence suffit."
  - affirmation: "Pour un âge, on distingue au moins trois classes : invalide, mineur, majeur."
    reponse: vrai
    explication: "Une valeur de chaque."
    phrase: "On complète par les valeurs limites entre classes."
---

## Définition

Une **classe d'équivalence** regroupe des entrées que le code **traite de la même façon**. Un seul exemple par classe suffit ; on complète par les **valeurs limites** entre classes.

## Analogie

Goûter une cuillère de chaque plat d'un buffet : inutile de finir chaque plat pour savoir s'il est bon.

## En Java

```java
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import static org.junit.jupiter.api.Assertions.assertEquals;

class TarifTest {
    static String categorie(int age) { return age < 0 ? "invalide" : age < 18 ? "mineur" : "majeur"; }

    @ParameterizedTest
    @CsvSource({"-5, invalide", "10, mineur", "40, majeur"})   // un exemple par classe
    void categories(int age, String attendu) { assertEquals(attendu, categorie(age)); }
}
```

## Pièges courants

- Tester dix valeurs de la même classe : elles vérifient la même chose.
- Oublier la classe des valeurs invalides.

## À retenir

- Une valeur par classe d'équivalence suffit.
- On complète par les valeurs limites entre classes.
