---
mot: FANIN
titre: Fan-in
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Fan-in
  url: https://en.wikipedia.org/wiki/Coupling_(computer_programming)
defis:
- affirmation: Modifier un module au fan-in élevé risque de toucher de nombreux appelants.
  reponse: vrai
  explication: Le fan-in compte les dépendances entrantes.
  phrase: Le fan-in compte les dépendances entrantes.
- affirmation: Le fan-in compte les modules que le module appelle.
  reponse: faux
  explication: Le fan-in compte les appelants, le fan-out les modules appelés.
  phrase: 'Confondre avec le fan-out : le fan-in compte les appelants, le fan-out les modules appelés.'
---

## Définition

Le fan-in d'un module est **le nombre de modules qui l'utilisent**. Il révèle les briques très sollicitées, où une modification peut casser beaucoup de code.

## Analogie

Un carrefour où arrivent beaucoup de routes, que l'on ne ferme pas sans prévoir de gros détours.

## En pratique

```text
Order  ---> Money
Refund ---> Money   # Money est utilisé par 3 modules
Cart   ---> Money
fan-in(Money)  = 3
fan-out(Money) = 0
```

## Pièges courants

- Confondre avec le fan-out : le fan-in compte les appelants, le fan-out les modules appelés.
- Juger un fan-in élevé toujours mauvais : stabiliser et tester le module très utilisé.

## À retenir

- Le fan-in compte les dépendances entrantes.
- Un module à fort fan-in doit rester stable.
