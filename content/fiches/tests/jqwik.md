---
mot: JQWIK
titre: jqwik
niveau: 3
voir_aussi: [PROPERTY, FORALL, SHRINKING]
docs:
  - titre: jqwik – User Guide
    url: https://jqwik.net/docs/current/user-guide.html
defis:
  - affirmation: "jqwik remplace JUnit 5."
    reponse: faux
    explication: "C'est un moteur qui tourne sur la plateforme JUnit 5, à côté de Jupiter."
    phrase: "jqwik tourne sur la plateforme JUnit 5."
  - affirmation: "jqwik génère les entrées et réduit les contre-exemples."
    reponse: vrai
    explication: "Génération et shrinking."
    phrase: "jqwik génère les entrées et réduit les contre-exemples."
---

## Définition

**jqwik** est la bibliothèque de **tests par propriétés** pour Java, branchée sur la **plateforme JUnit 5**. Elle **génère** les entrées, cherche les cas limites et **réduit** les contre-exemples. Son nom se prononce « quick », en clin d'œil à QuickCheck.

## Analogie

Un testeur infatigable qui essaie mille combinaisons, puis te montre la plus simple qui casse.

## En pratique

```bash
# Les propriétés jqwik tournent avec les tests JUnit 5 habituels
mvn test
# Échec : jqwik affiche le contre-exemple réduit et la graine pour le rejouer
```

## Pièges courants

- Croire que jqwik remplace JUnit : il tourne à côté, sur la même plateforme.
- Écrire une propriété qui recopie l'implémentation : elle ne vérifie rien.

## À retenir

- jqwik tourne sur la plateforme JUnit 5.
- jqwik génère les entrées et réduit les contre-exemples.
