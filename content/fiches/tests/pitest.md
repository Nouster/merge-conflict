---
mot: PITEST
titre: Pitest (PIT)
niveau: 3
voir_aussi: [MUTATION, MUTANT, JACOCO]
docs:
  - titre: PIT – Quickstart Maven
    url: https://pitest.org/quickstart/maven/
defis:
  - affirmation: "Pitest modifie le code source `.java` du projet."
    reponse: faux
    explication: "Il modifie le bytecode en mémoire ; les fichiers ne changent pas."
    phrase: "Pitest modifie le bytecode en mémoire."
  - affirmation: "Pitest peut limiter l'analyse aux fichiers modifiés."
    reponse: vrai
    explication: "Le test de mutation est coûteux."
    phrase: "Pitest peut se limiter aux fichiers modifiés."
---

## Définition

**Pitest** (ou PIT) est l'outil de **test de mutation** pour Java. Il crée des mutants en modifiant le **bytecode**, relance les tests contre chacun, et produit un rapport : mutants tués, survivants, et lignes non couvertes.

## Analogie

Un correcteur qui glisse exprès des fautes dans un texte pour voir si les relecteurs les trouvent.

## En pratique

```bash
# Lancer le test de mutation sur le projet Maven
mvn org.pitest:pitest-maven:mutationCoverage
# Rapport : target/pit-reports/index.html
```

## Pièges courants

- Lancer Pitest sur tout un gros projet à chaque PR : c'est très long.
- Croire qu'il modifie les fichiers sources : tout se passe en mémoire.

## À retenir

- Pitest modifie le bytecode en mémoire.
- Pitest peut se limiter aux fichiers modifiés.
