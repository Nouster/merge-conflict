---
mot: THROW
titre: "Throw"
niveau: 3
voir_aussi: [CATCH, ERROR, THENTHROW, TOTHROW]
docs:
  - titre: "Java Tutorials – How to Throw Exceptions"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/throwing.html
defis:
  - affirmation: "Le code placé après un `throw` dans le même bloc n'est pas exécuté."
    reponse: vrai
    explication: "L'exécution saute au `catch`."
    phrase: "Le code qui suit dans le bloc n'est pas exécuté."
  - affirmation: "En Java, `throws` lance une exception."
    reponse: faux
    explication: "`throws` ne fait que la déclarer dans la signature."
    phrase: "Confondre `throw`, qui lance, avec `throws` en Java, qui déclare."
---

## Définition

**throw** **interrompt le code en lançant une erreur**, qui remonte la pile d'appels jusqu'à un `catch`. Dans un test, une erreur non rattrapée suffit à le faire échouer.

## Analogie

Tirer le signal d'alarme : le trajet s'arrête et quelqu'un plus haut doit réagir.

## En pratique

```javascript
function retirer(solde, montant) {
  if (montant > solde) throw new Error('solde insuffisant'); // interrompt ici
  return solde - montant;
}

test('refuse un découvert', () => {
  expect(() => retirer(10, 20)).toThrow('solde insuffisant');
});
```

## Pièges courants

- Lancer une chaîne au lieu d'un objet `Error` et perdre la pile d'appels.
- Confondre `throw`, qui lance, avec `throws` en Java, qui déclare.

## À retenir

- `throw` lance une erreur immédiatement.
- Le code qui suit dans le bloc n'est pas exécuté.
