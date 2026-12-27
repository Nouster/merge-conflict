---
mot: DEAD
titre: Code mort
niveau: 2
voir_aussi: [UNUSED, LINT, COVERED]
docs:
  - titre: Java – Language Specification, instructions
    url: https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html
defis:
  - affirmation: "Un code jamais exécuté par les tests n'est pas forcément mort."
    reponse: vrai
    explication: "Il peut servir dans un cas non essayé."
    phrase: "Un code jamais exécuté par les tests n'est pas forcément mort."
  - affirmation: "Il vaut mieux garder le code mort au cas où."
    reponse: faux
    explication: "L'historique Git permet de le retrouver."
    phrase: "Garder du code mort « au cas où » : Git conserve l'historique."
---

## Définition

Le **code mort** (« dead code ») est du **code qui ne peut jamais s'exécuter ou dont le résultat ne sert à rien**. Il trompe le lecteur et aucun test ne peut lui donner un sens.

## Analogie

Une porte murée dans un couloir : elle reste là, mais personne ne passera jamais.

## En pratique

```javascript
function prix(ht) {
  return ht * 1.2;
  console.log('calculé'); // code mort : jamais atteint
}
```

## Pièges courants

- Confondre code non testé et code inatteignable.
- Garder du code mort « au cas où » : Git conserve l'historique.

## À retenir

- Inatteignable ou inutile : on le supprime.
- Un code jamais exécuté par les tests n'est pas forcément mort.
