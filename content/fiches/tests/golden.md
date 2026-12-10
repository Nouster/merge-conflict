---
mot: GOLDEN
titre: Fichier golden
niveau: 3
voir_aussi: [SNAPSHOT, ORACLE, ATTENDU]
docs:
  - titre: Wikipédia – Characterization test
    url: https://en.wikipedia.org/wiki/Characterization_test
defis:
  - affirmation: "Un fichier golden est généré à chaque exécution du test."
    reponse: faux
    explication: "Il est relu une fois puis gardé dans le dépôt."
    phrase: "Un fichier golden est relu une fois puis versionné."
  - affirmation: "Les tests golden servent souvent pour les générateurs de documents ou les compilateurs."
    reponse: vrai
    explication: "Des sorties longues."
    phrase: "Les tests golden conviennent aux sorties longues."
---

## Définition

Un fichier **golden** (ou *golden master*) est la **sortie de référence**, relue par un humain et **versionnée** dans le dépôt. Le test compare la sortie du programme à ce fichier. Pratique pour des sorties longues : rapports, PDF, code généré.

## Analogie

Le mètre étalon : la référence à laquelle on compare toutes les règles.

## En Java

```java
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class RapportTest {
    static String generer() { return "Total : 42 €\n"; }

    @Test
    void conformeAuGolden() throws Exception {
        String attendu = Files.readString(Path.of("src/test/resources/rapport.golden.txt"));   // versionné
        assertEquals(attendu, generer());
    }
}
```

## Pièges courants

- Régénérer le golden automatiquement à chaque échec.
- Mettre dans le golden des données qui changent (date, identifiant aléatoire).

## À retenir

- Un fichier golden est relu une fois puis versionné.
- Les tests golden conviennent aux sorties longues.
