---
mot: WHILE
titre: Boucle while
niveau: 1
voir_aussi: [EMPTY, CRASH]
docs:
  - titre: MDN – while
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while
defis:
  - affirmation: "Une boucle while peut ne jamais s'exécuter si sa condition est fausse dès le départ."
    reponse: vrai
    explication: "La condition est testée avant le premier tour."
    phrase: "while teste sa condition avant chaque tour."
  - affirmation: "Une boucle while s'arrête toute seule dès que la page se charge."
    reponse: faux
    explication: "Elle s'arrête seulement quand sa condition devient fausse."
    phrase: "Oublier de faire évoluer la condition : la boucle ne s'arrête jamais et fige la page."
---

## Définition

La boucle **while** répète un bloc tant que sa **condition reste vraie**. La condition est testée avant chaque tour : si elle est fausse dès le départ, le bloc ne s'exécute jamais.

## Analogie

Remplir un verre tant qu'il n'est pas plein : on vérifie avant chaque goutte.

## En pratique

```javascript
let essais = 0;
while (essais < 3) {
  essais++;
}
console.log(essais); // 3
```

## Pièges courants

- Oublier de faire évoluer la condition : la boucle ne s'arrête jamais et fige la page.
- Confondre while et do...while : la seconde teste la condition après le premier tour.

## À retenir

- while teste sa condition avant chaque tour.
- Une condition qui reste vraie tourne sans fin.
