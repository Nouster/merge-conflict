---
mot: PARTIELLE
titre: Couverture partielle
niveau: 2
voir_aussi: [DECISION, CONDITION, COUVERTURE]
docs:
  - titre: JaCoCo – Compteurs de couverture
    url: https://www.jacoco.org/jacoco/trunk/doc/counters.html
defis:
  - affirmation: "Une ligne en jaune dans le rapport n'a jamais été exécutée."
    reponse: faux
    explication: "Elle a été exécutée, mais pas toutes ses branches."
    phrase: "Une ligne en jaune a été exécutée, mais pas toutes ses branches."
  - affirmation: "Un test avec la condition vraie et un avec la condition fausse font passer la ligne au vert."
    reponse: vrai
    explication: "Les deux chemins sont parcourus."
    phrase: "Il faut un test par chemin pour passer au vert."
---

## Définition

Une ligne en couverture **partielle** a été exécutée, mais **pas toutes ses branches** : un `if` testé seulement quand il est vrai. Les rapports la colorent en **jaune**, entre le vert et le rouge.

## Analogie

Visiter une maison sans ouvrir une des portes : on y est passé, mais pas partout.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class TarifTest {
    static int prix(int age) { return age < 12 ? 5 : 10; }   // en jaune : un seul chemin testé

    @Test
    void enfant() { assertEquals(5, prix(8)); }
    // Il manque un test avec age >= 12 pour couvrir l'autre chemin.
}
```

## Pièges courants

- Lire le jaune comme du vert : une branche n'a jamais été testée.
- Ajouter un test sans assertion juste pour passer la ligne au vert.

## À retenir

- Une ligne en jaune a été exécutée, mais pas toutes ses branches.
- Il faut un test par chemin pour passer au vert.
