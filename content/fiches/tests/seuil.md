---
mot: SEUIL
titre: Seuil de couverture
niveau: 2
voir_aussi: [COUVERTURE, CIBLE, JACOCO]
docs:
  - titre: JaCoCo – Goal check
    url: https://www.jacoco.org/jacoco/trunk/doc/check-mojo.html
defis:
  - affirmation: "Monter le seuil de 40 % à 90 % d'un coup améliore vite les tests."
    reponse: faux
    explication: "On obtient surtout des tests vides, écrits pour le chiffre."
    phrase: "On monte un seuil doucement."
  - affirmation: "Un seuil fait échouer la construction si la couverture passe en dessous."
    reponse: vrai
    explication: "La CI refuse le code."
    phrase: "Un seuil fait échouer la construction sous le minimum."
---

## Définition

Un **seuil** de couverture est un **minimum** : si la couverture passe en dessous, la construction **échoue** et la CI refuse le code. Il empêche la couverture de **baisser**, sans garantir la qualité des tests.

## Analogie

La ligne de flottaison d'un bateau : si l'eau monte au-dessus, l'alarme sonne.

## En pratique

```bash
# JaCoCo : mesurer pendant les tests, puis vérifier le seuil réglé dans le pom.xml
mvn test jacoco:report jacoco:check
# [WARNING] Rule violated for bundle app: lines covered ratio is 0.72, but expected minimum is 0.80
```

## Pièges courants

- Fixer un seuil très haut d'un coup : on obtient des tests écrits pour le chiffre.
- Croire qu'atteindre le seuil prouve que les tests sont bons.

## À retenir

- Un seuil fait échouer la construction sous le minimum.
- On monte un seuil doucement.
