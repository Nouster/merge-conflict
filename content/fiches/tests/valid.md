---
mot: VALID
titre: "Donnée valide"
niveau: 1
voir_aussi: [VALIDATION, INPUT, EXPECTED, CHECK]
docs:
  - titre: "Jakarta Bean Validation"
    url: https://jakarta.ee/specifications/bean-validation/
defis:
  - affirmation: "Il faut aussi tester les données refusées."
    reponse: vrai
    explication: "Les bugs s'y cachent."
    phrase: "On teste aussi les données refusées."
  - affirmation: "Tester des données valides suffit."
    reponse: faux
    explication: "Les refus doivent aussi être vérifiés."
    phrase: "Tester seulement des données valides."
---

## Définition

Une donnée est **valide** quand elle **respecte les règles** attendues : un âge positif, un courriel bien formé. Les tests vérifient les données acceptées, mais aussi celles qui doivent être refusées.

## Analogie

Un ticket composté à la bonne date : le contrôleur le laisse passer.

## En Java

```java
class Age {
    // valide : entre 0 et 130
    static boolean estValide(int age) {
        return age >= 0 && age <= 130;
    }
}
```

## Pièges courants

- Tester seulement des données valides.
- Oublier les valeurs limites, comme 0 ou 130.

## À retenir

- Une donnée valide respecte les règles.
- On teste aussi les données refusées.
