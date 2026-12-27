---
mot: PROFILER
titre: "Outil de profilage"
niveau: 3
voir_aussi: [MEMORY, LAZY]
docs:
  - titre: "Chrome DevTools – onglet Performance"
    url: https://developer.chrome.com/docs/devtools/performance
defis:
  - affirmation: "La plupart des profilers mesurent le temps CPU passé par fonction."
    reponse: vrai
    explication: "Le temps CPU est la mesure la plus courante des profilers."
    phrase: "Croire qu'un profiler mesure la mémoire : la plupart mesurent le temps CPU passé par fonction."
  - affirmation: "Un profiler modifie le code pour mesurer chaque ligne."
    reponse: faux
    explication: "Un profiler par échantillonnage n'a pas besoin d'instrumenter le code."
    phrase: "Profiler une version de debug et conclure sur la production : les optimisations changent les mesures."
---

## Définition

Un **profiler** mesure où le programme passe son temps : il relève les fonctions les plus coûteuses, souvent par échantillonnage de la pile d'appels.

## Analogie

Un chronomètre posé sur chaque poste d'une chaîne de montage, pour voir lequel ralentit tout le monde.

## En pratique

```bash
node --cpu-prof script.js
ls *.cpuprofile
```

## Pièges courants

- Croire qu'un profiler mesure la mémoire : la plupart mesurent le temps CPU passé par fonction.
- Profiler une version de debug et conclure sur la production : les optimisations changent les mesures.

## À retenir

- Un profiler indique les fonctions qui consomment le plus de temps.
- L'échantillonnage lit la pile d'appels à intervalle régulier.
