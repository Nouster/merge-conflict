---
mot: STRICT
titre: Mode strict (Mockito)
niveau: 2
voir_aussi: [STUB, MOCKITO, THENRETURN]
docs:
  - titre: Mockito – Strictness
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/quality/Strictness.html
defis:
  - affirmation: "Une réponse programmée mais jamais utilisée est sans danger."
    reponse: faux
    explication: "Elle cache souvent un test qui ne teste plus ce qu'il croit."
    phrase: "Une réponse programmée jamais utilisée cache souvent un problème."
  - affirmation: "Avec `MockitoExtension`, le mode strict est activé par défaut."
    reponse: vrai
    explication: "`UnnecessaryStubbingException` le signale."
    phrase: "Avec `MockitoExtension`, le mode strict est activé par défaut."
---

## Définition

En **mode strict**, Mockito fait **échouer** un test qui programme une réponse **jamais utilisée** (`UnnecessaryStubbingException`). C'est souvent le signe qu'un test ne vérifie plus ce qu'il croit, ou qu'il traîne du code mort.

## Analogie

Un professeur qui raye les phrases inutiles d'une copie : elles cachent souvent une confusion.

## En Java

```java
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)   // mode strict par défaut
class CatalogueTest {
    interface Prix { int de(String produit); }
    @Mock Prix prix;

    @Test
    void stubInutile() {
        when(prix.de("stylo")).thenReturn(2);
        // jamais appelé → le test échoue : UnnecessaryStubbingException
    }
}
```

## Pièges courants

- Désactiver le mode strict pour faire taire l'erreur au lieu de retirer la ligne inutile.
- Programmer « au cas où » toutes les méthodes d'une doublure.

## À retenir

- Une réponse programmée jamais utilisée cache souvent un problème.
- Avec `MockitoExtension`, le mode strict est activé par défaut.
