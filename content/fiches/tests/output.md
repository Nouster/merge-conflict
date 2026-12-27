---
mot: OUTPUT
titre: "Output (sortie)"
niveau: 1
voir_aussi: [INPUT, CONSOLE, ACTUAL]
docs:
  - titre: "pytest – Capture de la sortie"
    url: https://docs.pytest.org/en/stable/how-to/capture-stdout-stderr.html
defis:
  - affirmation: "Une valeur renvoyée est plus simple à tester qu'un affichage."
    reponse: vrai
    explication: "Elle se compare directement, sans capturer la console."
    phrase: "Une valeur renvoyée est plus simple à tester qu'un affichage."
  - affirmation: "Lire la console à l'œil suffit à faire un test automatisé."
    reponse: faux
    explication: "Sans assertion, rien n'échoue tout seul."
    phrase: "Vérifier la sortie à l'œil dans la console au lieu d'écrire une assertion."
---

## Définition

L'**output** est **ce que le programme produit** : valeur renvoyée, texte affiché, fichier écrit. Un test fournit une entrée et compare cette sortie à l'attendu.

## Analogie

Un distributeur : on met une pièce (entrée) et on vérifie la boisson qui tombe (sortie).

## En pratique

```javascript
test('saluer affiche le nom', () => {
  const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
  console.log('Bonjour Ada');
  expect(spy).toHaveBeenCalledWith('Bonjour Ada'); // sortie vérifiée
  spy.mockRestore();
});
```

## Pièges courants

- Vérifier la sortie à l'œil dans la console au lieu d'écrire une assertion.
- Comparer un texte avec ses dates ou identifiants aléatoires : le test devient instable.

## À retenir

- Entrée connue, sortie vérifiée.
- Une valeur renvoyée est plus simple à tester qu'un affichage.
