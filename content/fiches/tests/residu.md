---
mot: RESIDU
titre: Résidu de test
niveau: 3
voir_aussi: [NETTOYAGE, AFTEREACH, PARALLELE]
docs:
  - titre: Martin Fowler – Eradicating Non-Determinism in Tests
    url: https://martinfowler.com/articles/nonDeterminism.html
defis:
  - affirmation: "Quand un test échoue à cause d'un résidu, c'est ce test qu'il faut corriger."
    reponse: faux
    explication: "C'est souvent le test précédent qui n'a pas nettoyé."
    phrase: "C'est souvent le test précédent qui a laissé le résidu."
  - affirmation: "Lancer les tests dans un ordre aléatoire révèle les résidus."
    reponse: vrai
    explication: "Le test fautif change de voisin."
    phrase: "Un ordre aléatoire des tests révèle les résidus."
---

## Définition

Un **résidu** est une donnée **laissée** par un test (une ligne en base, un fichier, une variable `static`) qui **fait échouer un autre** test. Le test fautif passe toujours ; c'est son voisin qui échoue, selon l'ordre d'exécution.

## Analogie

Des miettes laissées sur la table : c'est le client suivant qui se plaint.

## En Java

```java
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class InscriptionTest {
    static final List<String> inscrits = new ArrayList<>();   // état partagé

    @Test void inscrireAda() { inscrits.add("Ada"); }                  // laisse un résidu
    @Test void listeVideAuDepart() { assertEquals(0, inscrits.size()); }   // échoue selon l'ordre
}
```

## Pièges courants

- Corriger le test qui échoue alors que le fautif est celui qui laisse des traces.
- Compter sur l'ordre d'exécution des tests.

## À retenir

- C'est souvent le test précédent qui a laissé le résidu.
- Un ordre aléatoire des tests révèle les résidus.
