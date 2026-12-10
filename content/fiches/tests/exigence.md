---
mot: EXIGENCE
titre: Exigence
niveau: 1
voir_aussi: [VALIDATION, CAS, ATTENDU]
docs:
  - titre: ISTQB – Glossaire
    url: https://glossary.istqb.org/
defis:
  - affirmation: "Un test n'a rien à voir avec les exigences du client."
    reponse: faux
    explication: "Chaque test vérifie une exigence."
    phrase: "Chaque test vérifie une exigence."
  - affirmation: "Une exigence floue donne des tests flous."
    reponse: vrai
    explication: "« Rapide » ne se teste pas ; « en moins de 2 s » si."
    phrase: "Une exigence précise se teste ; une exigence floue, non."
---

## Définition

Une **exigence** est un **besoin** que le logiciel doit satisfaire : « un panier refuse une quantité négative ». Chaque cas de test en vérifie une. Une exigence se teste mieux quand elle est **précise**.

## Analogie

Le cahier des charges d'une maison : trois chambres, une rampe d'accès. On vérifie chaque point à la livraison.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertThrows;

class PanierTest {
    @Test
    void quantiteNegativeRefusee() {   // exigence : « une quantité négative est refusée »
        assertThrows(IllegalArgumentException.class, () -> Panier.ajouter(-1));
    }
}
class Panier { static void ajouter(int q) { if (q < 0) throw new IllegalArgumentException(); } }
```

## Pièges courants

- Écrire des tests sans savoir quelle exigence ils vérifient.
- Garder une exigence floue comme « rapide » : on ne peut pas la tester.

## À retenir

- Chaque test vérifie une exigence.
- Une exigence précise se teste ; une exigence floue, non.
