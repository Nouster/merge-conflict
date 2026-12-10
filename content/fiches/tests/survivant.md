---
mot: SURVIVANT
titre: Mutant survivant
niveau: 3
voir_aussi: [MUTANT, TUE, ASSERTION]
docs:
  - titre: PIT – Mutation testing
    url: https://pitest.org/
defis:
  - affirmation: "Un mutant survivant prouve que le code est faux."
    reponse: faux
    explication: "Il montre une ligne mal vérifiée par les tests."
    phrase: "Un survivant montre une ligne mal vérifiée."
  - affirmation: "On tue un survivant en ajoutant une assertion ou un cas de test."
    reponse: vrai
    explication: "Souvent un cas limite oublié."
    phrase: "On tue un survivant en ajoutant une assertion ou un cas."
---

## Définition

Un mutant **survivant** n'a été remarqué par **aucun test** : tous restent verts malgré la modification. La ligne est exécutée mais **mal vérifiée** : il manque une assertion ou un cas, souvent à une limite.

## Analogie

Une faute glissée dans un texte que personne n'a vue : la relecture a un trou.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MajoriteTest {
    static boolean majeur(int age) { return age >= 18; }

    @Test
    void trenteAnsEstMajeur() { assertTrue(majeur(30)); }
    // Le mutant « age > 18 » survit : aucun test ne vérifie 18 pile.
}
```

## Pièges courants

- Ajouter un test sans assertion : le survivant reste vivant.
- Croire qu'un survivant prouve un bug : il prouve un trou dans les tests.

## À retenir

- Un survivant montre une ligne mal vérifiée.
- On tue un survivant en ajoutant une assertion ou un cas.
