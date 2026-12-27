---
mot: LITERAL
titre: LITERAL
niveau: 1
voir_aussi: [OBJECT, ARRAY]
docs:
  - titre: "MDN – Glossaire : Literal"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Literal
defis:
  - affirmation: "Chaque évaluation de {} crée un nouvel objet."
    reponse: vrai
    explication: "C'est pourquoi deux {} ne sont jamais égaux avec ===."
    phrase: "Chaque évaluation de {} ou [] crée un nouvel objet ou tableau."
  - affirmation: "Sans guillemets, 'Ada' et Ada désignent la même valeur."
    reponse: faux
    explication: "Ada sans guillemets est lu comme un nom de variable."
    phrase: "Confondre 'Ada' et Ada : sans guillemets, c'est un nom de variable."
---

## Définition

Un **littéral** est une valeur écrite directement dans le code, comme 36, 'Ada' ou [1, 2, 3]. Le programme la lit telle quelle, sans la calculer.

## Analogie

Un prix écrit sur l'étiquette : la valeur est là, lisible, sans calcul.

## En pratique

```javascript
const age = 36;
const nom = 'Ada';
const liste = [1, 2, 3];
```

## Pièges courants

- Confondre 'Ada' et Ada : sans guillemets, c'est un nom de variable.
- Croire que {} renvoie toujours le même objet : chaque évaluation en crée un nouveau.

## À retenir

- Un littéral est une valeur écrite dans le code.
- Chaque évaluation de {} ou [] crée un nouvel objet ou tableau.
