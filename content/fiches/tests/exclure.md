---
mot: EXCLURE
titre: Exclure de la couverture
niveau: 2
voir_aussi: [COUVERTURE, MORT, SEUIL]
docs:
  - titre: JaCoCo – Options d'exclusion
    url: https://www.jacoco.org/jacoco/trunk/doc/report-mojo.html
defis:
  - affirmation: "Exclure beaucoup de classes est une bonne façon d'atteindre le seuil."
    reponse: faux
    explication: "On gonfle le chiffre sans rien améliorer."
    phrase: "Exclure pour atteindre le seuil gonfle le chiffre sans rien améliorer."
  - affirmation: "On exclut souvent le code généré, comme les classes produites par un outil."
    reponse: vrai
    explication: "Personne ne l'écrit à la main."
    phrase: "On exclut le code généré et la configuration."
---

## Définition

On peut **exclure** du calcul de couverture le code qui n'a pas à être testé : code **généré**, classes de **configuration**, point d'entrée `main`. Le chiffre reflète alors mieux le vrai code métier.

## Analogie

Retirer les pages de garde d'un livre avant de compter les pages lues.

## En pratique

```bash
# Exclure les classes générées du rapport JaCoCo (motif de fichiers)
mvn test jacoco:report -Djacoco.excludes='**/generated/**'
```

## Pièges courants

- Exclure du code métier pour atteindre le seuil.
- Oublier de revoir les exclusions quand le code change.

## À retenir

- On exclut le code généré et la configuration.
- Exclure pour atteindre le seuil gonfle le chiffre sans rien améliorer.
