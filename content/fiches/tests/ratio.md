---
mot: RATIO
titre: Ratio de couverture
niveau: 2
voir_aussi: [COVERAGE, PERCENT, COVERED]
docs:
  - titre: JaCoCo – check
    url: https://www.jacoco.org/jacoco/trunk/doc/check-mojo.html
defis:
  - affirmation: "Une ligne couverte n'est pas forcément vérifiée par une assertion."
    reponse: vrai
    explication: "La couverture mesure l'exécution."
    phrase: "Une ligne couverte n'est pas forcément vérifiée par une assertion."
  - affirmation: "Un ratio élevé prouve que le code est bien testé."
    reponse: faux
    explication: "Sans assertions, il ne prouve rien."
    phrase: "Prendre un ratio élevé pour une preuve que le code est bien testé."
---

## Définition

Un ratio est **une part rapportée à un total**, par exemple les lignes couvertes sur les lignes mesurées. Il permet de fixer un seuil, mais ne dit rien de la qualité des assertions.

## Analogie

Le nombre de pages lues sur le nombre total : il ne dit pas si on a compris.

## En pratique

```xml
<limit>
  <counter>LINE</counter>
  <value>COVEREDRATIO</value>
  <minimum>0.80</minimum> <!-- 80 % des lignes au moins -->
</limit>
```

## Pièges courants

- Prendre un ratio élevé pour une preuve que le code est bien testé.
- Comparer des pourcentages sans regarder les totaux.

## À retenir

- Une ligne couverte n'est pas forcément vérifiée par une assertion.
- Couvert ne veut pas dire vérifié.
