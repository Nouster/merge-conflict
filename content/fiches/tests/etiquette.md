---
mot: ETIQUETTE
titre: Étiquette (@Tag)
niveau: 1
voir_aussi: [SUITE, ANNOTATION, RAPIDE]
docs:
  - titre: JUnit 5 – Tags
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-tagging-and-filtering
defis:
  - affirmation: "Une étiquette change la façon dont le test s'exécute."
    reponse: faux
    explication: "Elle sert seulement à choisir quels tests lancer."
    phrase: "Une étiquette sert à choisir quels tests lancer."
  - affirmation: "On peut lancer seulement les tests d'une étiquette avec Maven."
    reponse: vrai
    explication: "`mvn test -Dgroups=rapide`."
    phrase: "Maven lance une catégorie avec `-Dgroups`."
---

## Définition

Une **étiquette** (`@Tag("lent")`) range un test dans une **catégorie**. On peut ensuite **choisir** les tests à lancer : les rapides à chaque sauvegarde, les lents la nuit.

## Analogie

Des gommettes de couleur sur des dossiers : on sort seulement les rouges.

## En Java

```java
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class RapportTest {
    @Test
    @Tag("lent")          // lancé seulement quand on demande les tests lents
    void genereLeRapportAnnuel() {
        // …
    }
}
```

## Pièges courants

- Inventer une étiquette différente dans chaque classe : impossible de filtrer.
- Croire qu'une étiquette change l'exécution du test.

## À retenir

- Une étiquette sert à choisir quels tests lancer.
- Maven lance une catégorie avec `-Dgroups`.
