---
mot: BORD
titre: Cas de bord
niveau: 2
voir_aussi: [LIMITE, VIDE, EQUIVALENCE]
docs:
  - titre: ISTQB – Glossaire
    url: https://glossary.istqb.org/
defis:
  - affirmation: "Un cas de bord est un cas qui n'arrive jamais."
    reponse: faux
    explication: "Il arrive, et c'est là que le code casse."
    phrase: "Liste vide, un seul élément, valeur maximale : trois cas de bord classiques."
  - affirmation: "Liste vide, un seul élément, valeur maximale : trois cas de bord classiques."
    reponse: vrai
    explication: "À tester à chaque fois."
    phrase: "C'est souvent sur les cas de bord que le code casse."
---

## Définition

Un **cas de bord** est une situation **à l'extrême** : la valeur pile sur la limite, une liste vide ou d'un seul élément, la date du 29 février. Rares en apparence, ils cassent souvent le code.

## Analogie

Le bord d'une table : c'est là que le verre tombe.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class MaxTest {
    static int max(int[] t) { int m = t[0]; for (int x : t) m = Math.max(m, x); return m; }

    @Test
    void unSeulElement() { assertEquals(7, max(new int[] {7})); }   // cas de bord
}
```

## Pièges courants

- Croire qu'un cas de bord est trop rare pour être testé.
- Oublier la liste d'un seul élément.

## À retenir

- Liste vide, un seul élément, valeur maximale : trois cas de bord classiques.
- C'est souvent sur les cas de bord que le code casse.
