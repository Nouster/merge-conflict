---
mot: COVERED
titre: Ligne couverte (covered)
niveau: 2
voir_aussi: [COVERAGE, PARTIAL, MISSING]
docs:
  - titre: "JaCoCo – Coverage Counters"
    url: https://www.jacoco.org/jacoco/trunk/doc/counters.html
defis:
  - affirmation: "Un rapport de couverture révèle le code jamais exécuté."
    reponse: vrai
    explication: "C'est son intérêt principal."
    phrase: "Le code jamais exécuté est la vraie information du rapport."
  - affirmation: "Une ligne exécutée est forcément vérifiée."
    reponse: faux
    explication: "Il faut des assertions."
    phrase: "Exécuté ne veut pas dire vérifié."
---

## Définition

Dans un rapport de couverture, **covered** compte ce que les tests ont **exécuté**, et « missed » le reste. Cela montre le code jamais parcouru, pas la qualité des vérifications.

## Analogie

Les rues surlignées sur un plan : on y est passé, sans dire si on a bien regardé.

## En pratique

```xml
<!-- extrait d'un rapport JaCoCo -->
<method name="remise" desc="(I)I">
  <counter type="LINE" missed="1" covered="4"/>   <!-- 4 lignes exécutées -->
  <counter type="BRANCH" missed="1" covered="1"/>
</method>
```

## Pièges courants

- Prendre une ligne exécutée pour une ligne vérifiée.
- Écrire des tests sans assertion pour faire monter le chiffre.

## À retenir

- Exécuté ne veut pas dire vérifié.
- Le code jamais exécuté est la vraie information du rapport.
