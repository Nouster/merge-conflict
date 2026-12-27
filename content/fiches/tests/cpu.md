---
mot: CPU
titre: Temps processeur
niveau: 3
voir_aussi: [MEMORY, LATENCY, PROFILE, SATURATION]
docs:
  - titre: Node.js – process.cpuUsage
    url: https://nodejs.org/api/process.html#processcpuusagepreviousvalue
defis:
  - affirmation: "Une attente consomme peu de temps CPU."
    reponse: vrai
    explication: "Le processeur n'y travaille presque pas."
    phrase: "Une attente consomme peu de CPU."
  - affirmation: "Un seuil serré reste fiable sur une machine de CI chargée."
    reponse: faux
    explication: "La mesure varie beaucoup."
    phrase: "Tester la performance sur une machine de CI chargée avec un seuil serré."
---

## Définition

Le temps CPU **mesure le travail réellement fait par le processeur**. Il diffère du temps écoulé, qui inclut aussi les attentes.

## Analogie

Le temps passé à cuisiner, sans compter l'attente devant le four.

## En pratique

```javascript
const avant = process.cpuUsage();

let total = 0;
for (let i = 0; i < 1e6; i += 1) total += i;

const ecart = process.cpuUsage(avant); // en microsecondes
console.log(ecart.user, ecart.system, total);
```

## Pièges courants

- Confondre temps CPU et temps écoulé.
- Tester la performance sur une machine de CI chargée avec un seuil serré.

## À retenir

- Une attente consomme peu de CPU.
- `process.cpuUsage` compte en microsecondes.
