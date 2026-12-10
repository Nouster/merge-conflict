---
mot: TAUX
titre: Taux de couverture
niveau: 2
voir_aussi: [COUVERTURE, METRIQUE, SEUIL]
docs:
  - titre: JaCoCo – Compteurs de couverture
    url: https://www.jacoco.org/jacoco/trunk/doc/counters.html
defis:
  - affirmation: "Il n'existe qu'un seul taux de couverture."
    reponse: faux
    explication: "Lignes, branches, méthodes, instructions : chacun a le sien."
    phrase: "Lignes, branches, méthodes : chacun a son taux."
  - affirmation: "Le taux de branches est souvent plus bas que celui des lignes."
    reponse: vrai
    explication: "Un `if` peut être exécuté sans que son `else` le soit."
    phrase: "Le taux de branches est souvent plus bas que celui des lignes."
---

## Définition

Le **taux** de couverture est un **pourcentage** : la part des lignes (ou des branches, des méthodes…) exécutées par les tests. Le même code peut afficher 90 % de lignes et 60 % de branches.

## Analogie

Le pourcentage de batterie : utile, mais il ne dit pas tout de l'état du téléphone.

## En Java

```java
class Tarif {
    static int prix(int age) {
        int prix = 10;              // exécutée par un test avec age = 30
        if (age < 12) prix = 5;     // le if est exécuté, mais la branche « vrai » jamais :
        return prix;                // 100 % des lignes visitées sauf une, 50 % des branches
    }
}
```

## Pièges courants

- Ne regarder que le taux de lignes : les branches oubliées passent inaperçues.
- Comparer les taux de deux projets qui ne mesurent pas la même chose.

## À retenir

- Lignes, branches, méthodes : chacun a son taux.
- Le taux de branches est souvent plus bas que celui des lignes.
