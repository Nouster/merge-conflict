---
mot: SERVICE
titre: Couche service
niveau: 2
voir_aussi: [MOCK, UNIT, ISOLATION]
docs:
  - titre: Spring – Classpath scanning
    url: https://docs.spring.io/spring-framework/reference/core/beans/classpath-scanning.html
defis:
  - affirmation: "La couche service porte les règles métier."
    reponse: vrai
    explication: "Le contrôleur et le dépôt n'ont pas ce rôle."
    phrase: "Le service porte les règles métier."
  - affirmation: "Il faut démarrer tout Spring pour tester une règle métier."
    reponse: faux
    explication: "Un test unitaire suffit avec une doublure."
    phrase: "Démarrer tout Spring pour vérifier une simple règle."
---

## Définition

La **couche service** porte les **règles métier**, entre le point d'entrée et l'accès aux données. Isolée de la base par une interface, elle se teste rapidement avec une doublure.

## Analogie

Le chef en cuisine : il applique la recette, sans servir en salle ni faire les courses.

## En Java

```java
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
interface Stock { int quantite(String ref); }
class CommandeService {
    private final Stock stock;
    CommandeService(Stock stock) { this.stock = stock; }
    boolean peutCommander(String ref) { return stock.quantite(ref) > 0; } // règle métier
}
class CommandeServiceTest {
    @Test void refuseSiStockVide() {
        Assertions.assertFalse(new CommandeService(ref -> 0).peutCommander("A1"));
    }
}
```

## Pièges courants

- Mettre les règles métier dans le contrôleur : elles deviennent pénibles à tester.
- Démarrer tout Spring pour vérifier une simple règle.

## À retenir

- Le service porte les règles métier.
- Un test unitaire lui fournit une doublure du dépôt.
