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
    phrase: "Croire qu'un test réussi prouve l'absence de bug : il ne vérifie que ses propres cas."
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

- Croire qu'un test réussi prouve l'absence de bug : il ne vérifie que ses propres cas.
- Écrire un test sans vérification : il passe toujours.

## À retenir

- Vérifie automatiquement
- Échoue si le résultat diffère
