---
mot: PROFILER
titre: "Profiler"
niveau: 3
voir_aussi: ["LEAK", "WARMUP"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Un profiler indique où le CPU passe son temps."
    reponse: vrai
    explication: "Il regroupe les échantillons par méthode."
    phrase: "Il cherche les méthodes les plus coûteuses"
  - affirmation: "Un profiler corrige automatiquement les lenteurs."
    reponse: faux
    explication: "Il mesure, il ne modifie pas le code."
    phrase: "Optimiser sans mesurer : le code lent est rarement celui qu'on croit."
---

## Définition

Outil qui **échantillonne la pile d'appels** de la JVM pour repérer le code qui consomme le plus de CPU. `async-profiler` en est un exemple courant.

## Analogie

Un chronomètre qui note régulièrement où en est le travail.

## En pratique

```text
# profil CPU de la JVM pendant 30 secondes
./profiler.sh -d 30 -f profil.html <pid>
```

## Pièges courants

- Optimiser sans mesurer : le code lent est rarement celui qu'on croit.
- Regarder le seul temps écoulé : un profileur montre aussi le processeur et la mémoire.

## À retenir

- Il cherche les méthodes les plus coûteuses
- Il s'utilise en charge réelle comme en test
