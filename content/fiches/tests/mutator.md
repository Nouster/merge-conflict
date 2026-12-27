---
mot: MUTATOR
titre: "Opérateur de mutation (mutator)"
niveau: 3
voir_aussi: [MUTANT, MUTATION, PITEST, COVERAGE]
docs:
  - titre: "PIT – Mutators"
    url: https://pitest.org/quickstart/mutators/
defis:
  - affirmation: "Le mutator est la règle et le mutant le code modifié."
    reponse: vrai
    explication: "La règle sert à fabriquer les variantes."
    phrase: "Confondre le mutator, qui est la règle, avec le mutant, qui est le code modifié."
  - affirmation: "Activer tous les mutators accélère l'analyse."
    reponse: faux
    explication: "Plus de mutants veut dire plus de temps."
    phrase: "Activer tous les mutators ralentit beaucoup l'analyse et ajoute du bruit."
---

## Définition

Un mutator est **une règle qui injecte un petit défaut précis dans le code**. PIT l'applique pour créer des mutants et voir si les tests les détectent.

## Analogie

Un correcteur farceur qui glisse toujours le même type de faute dans un texte, pour vérifier que le relecteur la voit.

## En pratique

```xml
<configuration>
  <mutators>
    <!-- change < en <= et > en >= -->
    <mutator>CONDITIONALS_BOUNDARY</mutator>
    <mutator>MATH</mutator>
  </mutators>
</configuration>
```

## Pièges courants

- Activer tous les mutators ralentit beaucoup l'analyse et ajoute du bruit.
- Confondre le mutator, qui est la règle, avec le mutant, qui est le code modifié.

## À retenir

- Un mutator produit des mutants.
- Le groupe par défaut suffit pour commencer.
