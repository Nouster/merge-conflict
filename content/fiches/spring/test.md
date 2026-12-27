---
mot: TEST
titre: "Test (JUnit)"
niveau: 1
voir_aussi: ["FINAL", "CREATE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "@Test marque une méthode de test JUnit."
    reponse: vrai
    explication: "JUnit lance les méthodes annotées."
    phrase: "Vérifie automatiquement"
  - affirmation: "Un test réussi prouve qu'il n'y a aucun bug."
    reponse: faux
    explication: "Il prouve seulement les cas testés."
    phrase: "Un test réussi prouve l'absence de bug."
---

## Définition

Un **test** exécute du code et vérifie qu'il produit le résultat attendu, de façon automatique.

## Analogie

Comme un contrôle qualité qui vérifie chaque pièce avant la livraison.

## En Java

```java
@SpringBootTest
class ClientServiceTest {
    @Test // vérifie que le contexte se charge
    void contexteCharge() {}
}
```

## Pièges courants

- Un test réussi prouve l'absence de bug.
- Un test ne peut pas vérifier une base de données.

## À retenir

- Vérifie automatiquement
- Échoue si le résultat diffère
