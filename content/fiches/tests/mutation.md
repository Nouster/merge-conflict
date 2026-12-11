---
mot: MUTATION
titre: Test de mutation
niveau: 3
voir_aussi: [COUVERTURE, ASSERTJ, REFACTORING]
docs:
  - titre: PIT – Mutation testing
    url: https://pitest.org/
  - titre: PIT – Mutators
    url: https://pitest.org/quickstart/mutators/
defis:
  - affirmation: "Un mutant qui survit révèle un trou dans les tests."
    reponse: vrai
    explication: "Aucun test n'a vu le changement."
    phrase: "Mutant tué = tests utiles ; mutant survivant = trou dans les tests."
  - affirmation: "Il faut viser 100 % de mutants tués."
    reponse: faux
    explication: "Certains mutants sont équivalents au code d'origine."
    phrase: "Viser 100 % de mutants tués : certains mutants sont équivalents au code d'origine."
---

## Définition

Le **test de mutation** évalue la qualité des tests eux-mêmes. Un outil (**PIT** en Java) modifie le code automatiquement : `>` devient `>=`, `+` devient `-`, un `return` renvoie autre chose… Chaque version modifiée est un **mutant**. Si au moins un test échoue, le mutant est **tué** ; s'il **survit**, c'est qu'aucun test ne vérifie ce comportement.

## Analogie

Glisser exprès des erreurs dans une copie pour vérifier que le correcteur les trouve : s'il laisse passer une faute grossière, sa correction n'est pas fiable.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class Majorite {
    static boolean majeur(int age) {
        return age >= 18;   // PIT essaie age > 18 : ce mutant doit être tué
    }
}

class MajoriteTest {
    @Test void dixHuitAnsEstMajeur() { assertTrue(Majorite.majeur(18)); }   // tue le mutant « > »
    @Test void dixSeptAnsEstMineur() { assertFalse(Majorite.majeur(17)); }
}
```

```bash
# Lancer PIT avec Maven (plugin pitest-maven déclaré dans le pom.xml)
mvn test-compile org.pitest:pitest-maven:mutationCoverage
```

## Pièges courants

- Ne tester que des valeurs « au milieu » (30 ans, 5 ans) : les mutants aux limites survivent.
- Viser 100 % de mutants tués : certains mutants sont équivalents au code d'origine.
- Lancer PIT sur tout le projet à chaque commit : c'est long, cibler les classes critiques.

## À retenir

- Mutant tué = tests utiles ; mutant survivant = trou dans les tests.
- Tester les valeurs limites.
- Complète la couverture : elle dit ce qui est exécuté, la mutation ce qui est vérifié.
