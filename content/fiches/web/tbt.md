---
mot: TBT
titre: "TBT : temps bloquant total"
niveau: 3
voir_aussi: [LCP, FRAME]
docs:
  - titre: "MDN – Glossaire : long task"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Long_task
defis:
  - affirmation: "Une tâche de plus de 50 ms est considérée comme longue pour le TBT."
    reponse: vrai
    explication: "Au-delà de 50 ms, le temps restant de la tâche compte comme bloquant."
    phrase: "Une tâche longue dépasse 50 ms et bloque le thread principal."
  - affirmation: "Un script qui tourne 300 ms n'a aucun effet sur les clics une fois la page affichée."
    reponse: faux
    explication: "Pendant ces 300 ms, le thread principal est bloqué et ne répond pas."
    phrase: "Croire que le TBT vaut 0 si la page s'affiche vite : il mesure l'interactivité, pas le rendu."
---

## Définition

Le **TBT** (Total Blocking Time) additionne, entre le premier affichage et l'interactivité, la part bloquante de chaque tâche du thread principal. Une tâche longue dépasse 50 ms, et seul le temps au-delà de ces 50 ms compte comme bloquant.

## Analogie

Une file à la caisse : un client qui prend trop de temps bloque ceux qui attendent derrière, même si le magasin est ouvert.

## En pratique

```javascript
function lourd() {
  const fin = Date.now() + 300;
  while (Date.now() < fin) {}
}
lourd();
```

## Pièges courants

- Ne mesurer que le temps de chargement : un script de 300 ms bloque les clics après l'affichage.
- Croire que le TBT vaut 0 si la page s'affiche vite : il mesure l'interactivité, pas le rendu.

## À retenir

- Une tâche longue dépasse 50 ms et bloque le thread principal.
- Le TBT additionne ce temps bloquant ; Lighthouse vise moins de 200 ms.
